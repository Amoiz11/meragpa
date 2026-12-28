import ParticleBackground from "@/components/background/ParticleBackground";

export default function Terms() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col relative">
      <div className="absolute inset-0 z-0 opacity-50 pointer-events-none">
        <ParticleBackground />
      </div>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 w-full">
      <h1 className="text-4xl font-heading font-bold text-[#14121F] mb-8">
        Terms & Privacy
      </h1>
      
      <div className="prose prose-[#6B6785] max-w-none space-y-8">
        <section>
          <h2 className="text-2xl font-heading font-bold text-[#14121F] mb-4">Terms of Use</h2>
          <p>
            Welcome to MeraGPA. By using our platform, you agree to these terms. Our tools are provided to help you estimate your academic standing.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-heading font-bold text-[#14121F] mb-4">Disclaimer</h2>
          <p>
            The calculations provided by MeraGPA are for <strong>guidance purposes only</strong>. While we strive to maintain accurate grading scales for various universities, policies may change and edge cases can exist in official university systems. 
          </p>
          <p className="font-medium text-[#14121F] bg-[#F6F4FE] p-4 rounded-lg border border-[#14121F]/10 mt-8">
            You should always verify your final GPA and CGPA against your official university transcript or portal. MeraGPA is not responsible for any discrepancies between our calculations and your official results.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-heading font-bold text-[#14121F] mb-4">Privacy Notice</h2>
          <p>
            We respect your privacy. MeraGPA works entirely in your browser. 
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>We do not store your marks, grades, or personal information on our servers.</li>
            <li>All calculations are performed locally on your device.</li>
            <li>Generated PDF transcripts are created locally and downloaded directly to your device without passing through any external servers.</li>
          </ul>
        </section>
      </div>
      </div>
    </div>
  );
}
