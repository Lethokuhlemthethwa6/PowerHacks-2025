const express = require('express');
const router = express.Router();
const Incident = require('../models/Incident');
const Comment = require('../models/Comment');
const auth = require('../middleware/authMiddleware');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { uploadToS3IfConfigured } = require('../utils/storage');

// local uploads folder
const UPLOAD_DIR = path.join(__dirname, '..', '..', 'uploads');
if(!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: function(req,file,cb){ cb(null, UPLOAD_DIR); },
  filename: function(req,file,cb){ cb(null, Date.now() + '-' + file.originalname); }
});
const upload = multer({ storage });

// Create incident (allows anonymous). If authenticated, attach reporterId.
router.post('/', auth, upload.array('files', 6), async (req,res) => {
  try{
    const data = req.body;
    // Set user field if authenticated
    if(req.user) {
      data.user = req.user._id;
    }
    data.anonymous = data.anonymous === 'true' || data.anonymous === true;
    // handle uploaded files
    const files = req.files || [];
    const uploadedUrls = [];
    for(const f of files){
      // attempt S3 upload if configured, otherwise use local path
      const result = await uploadToS3IfConfigured(f.path, f.filename);
      uploadedUrls.push(result);
    }
    if(uploadedUrls.length) data.media = uploadedUrls;
    const incident = await Incident.create(data);
    
    // Return incident with moderationScore structure expected by frontend
    res.json({ 
      incident, 
      moderationScore: incident.moderationScore 
    });
  }catch(err){ 
    console.error('Create incident error:', err); 
    res.status(500).json({ message: err.message || 'Failed to create incident' });
  }
});

// List incidents with pagination & optional tag/status filters
// GET /?page=1&limit=10&status=open&tag=harassment&userId=123
router.get('/', async (req,res) => {
  try{
    const page = Math.max(1, parseInt(req.query.page || '1'));
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit || '10')));
    const skip = (page-1)*limit;
    const filter = {};
    if(req.query.status) filter.status = req.query.status;
    if(req.query.tag) filter.tags = req.query.tag;
    if(req.query.userId) filter.user = req.query.userId;
    const total = await Incident.countDocuments(filter);
    const incidents = await Incident.find(filter).populate('user', 'name email').sort({createdAt:-1}).skip(skip).limit(limit);
    const pages = Math.ceil(total / limit);
    res.json({incidents, page, pages, total, limit});
  }catch(err){ console.error(err); res.status(500).json({message: err.message || 'Failed to fetch incidents'})}
});

// Get incident by id including comments
router.get('/:id', async (req,res) => {
  try{
    const id = req.params.id;
    const incident = await Incident.findById(id).lean();
    if(!incident) return res.status(404).json({error:'not found'});
    const comments = await Comment.find({incidentId:id}).sort({createdAt:1});
    incident.comments = comments;
    res.json({ok:true, incident});
  }catch(err){ console.error(err); res.status(500).json({error:'server'})}
});

// Add comment to incident (requires auth)
router.post('/:id/comments', auth, async (req,res) => {
  try{
    if(!req.user) return res.status(401).json({error:'login required to comment'});
    const id = req.params.id;
    const {text} = req.body;
    const comment = await Comment.create({incidentId:id, authorId:req.user._id, text});
    res.json({ok:true, comment});
  }catch(err){ console.error(err); res.status(500).json({error:'server'})}
});

module.exports = router;
