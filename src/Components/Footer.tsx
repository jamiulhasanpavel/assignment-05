import logo from "../assets/logo-text.png";

function Footer() {
  return (
    <footer id="about" className="border-t border-gray-200">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-8 text-left md:grid-cols-4">

          <div>
            <img
              src={logo}
              alt="Dev Stack Logo"
              className="h-12 w-auto object-contain"
            />

            <p className="mt-2 max-w-sm text-sm text-gray-500">
              Curate your ideal development stack and
              explore modern technologies.
            </p>
            <div className="mt-4 flex gap-4 text-sm font-semibold text-gray-600">
              <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold">
              Product
            </h4>

            <div className="mt-3 space-y-2 text-sm text-gray-500">
              <p>Home</p>
              <p>Technologies</p>
              <p>Projects</p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold">
              Company
            </h4>

            <div className="mt-3 space-y-2 text-sm text-gray-500">
              <p>About</p>
              <p>Contact</p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold">Legal</h4>
            <div className="mt-3 space-y-2 text-sm text-gray-500">
              <p>Privacy</p>
              <p>Terms</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t pt-6 text-xs text-gray-400 sm:flex-row">
          <p>© 2026 Dev Stack. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;