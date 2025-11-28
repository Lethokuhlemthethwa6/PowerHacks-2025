const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 md:p-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Terms of Service</h1>
          
          <div className="prose dark:prose-invert max-w-none space-y-6 text-gray-700 dark:text-gray-300">
            <p className="text-lg">
              <strong>Last updated:</strong> {new Date().toLocaleDateString()}
            </p>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">1. Acceptance of Terms</h2>
              <p>
                By accessing and using SafeSphere, you accept and agree to be bound by these Terms of Service. If you do not agree, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">2. User Responsibilities</h2>
              <p>You agree to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Provide accurate and truthful information</li>
                <li>Maintain the security of your account</li>
                <li>Not post false, misleading, or malicious content</li>
                <li>Respect other users and their privacy</li>
                <li>Comply with all applicable laws and regulations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">3. Incident Reporting</h2>
              <p>
                When reporting incidents, you must:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Report only genuine safety concerns</li>
                <li>Not make false or exaggerated reports</li>
                <li>Respect the privacy of others involved</li>
                <li>Not use the platform for harassment or defamation</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">4. Content Ownership</h2>
              <p>
                You retain ownership of content you post. However, by posting, you grant SafeSphere a license to use, display, and distribute your content on our platform.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">5. Moderation</h2>
              <p>
                We reserve the right to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Review and moderate all content</li>
                <li>Remove content that violates our policies</li>
                <li>Suspend or terminate accounts for violations</li>
                <li>Report illegal activity to authorities</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">6. Prohibited Activities</h2>
              <p>You must not:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Use the platform for illegal activities</li>
                <li>Attempt to breach security measures</li>
                <li>Spam or engage in commercial activities without permission</li>
                <li>Impersonate others or misrepresent your identity</li>
                <li>Upload malicious software or code</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">7. Disclaimer</h2>
              <p>
                SafeSphere is provided "as is" without warranties. We do not guarantee the accuracy of user-submitted content and are not responsible for actions taken based on platform information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">8. Limitation of Liability</h2>
              <p>
                SafeSphere shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the platform.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">9. Changes to Terms</h2>
              <p>
                We may modify these terms at any time. Continued use after changes constitutes acceptance of the new terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">10. Contact</h2>
              <p>
                For questions about these Terms, contact us at:
              </p>
              <p className="font-semibold">
                Email: legal@safesphere.com<br />
                Address: 123 Safety Street, Community City, CC 12345
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
