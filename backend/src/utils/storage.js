const fs = require('fs');
const path = require('path');
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');

const USE_S3 = process.env.USE_S3 === 'true';
const S3_BUCKET = process.env.S3_BUCKET;

async function uploadToS3IfConfigured(localFilePath, filename){
  if(USE_S3 && S3_BUCKET && process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY){
    // Upload to S3 using AWS SDK v3
    const client = new S3Client({ region: process.env.AWS_REGION || 'us-east-1' });
    const body = fs.createReadStream(localFilePath);
    const key = `uploads/${Date.now()}-${filename}`;
    const cmd = new PutObjectCommand({ Bucket: S3_BUCKET, Key: key, Body: body });
    await client.send(cmd);
    // Optionally remove local file
    try{ fs.unlinkSync(localFilePath); }catch(e){}
    // Return S3 URL placeholder (you may want to construct a CloudFront or S3 URL)
    return `s3://${S3_BUCKET}/${key}`;
  }else{
    // return a local relative path
    return `/uploads/${filename}`;
  }
}

module.exports = { uploadToS3IfConfigured };
