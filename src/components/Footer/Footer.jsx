import React from "react";
import { Link } from "react-router-dom";
import Logo from "../Logo";

function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-4 text-slate-600">
      <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Logo width="60px" />
          <span className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} All Rights Reserved.
          </span>
        </div>

        <ul className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
          <li>
            <Link className="hover:text-blue-600 transition" to="/">
              Features
            </Link>
          </li>
          <li>
            <Link className="hover:text-blue-600 transition" to="/">
              Support
            </Link>
          </li>
          <li>
            <Link className="hover:text-blue-600 transition" to="/">
              Privacy Policy
            </Link>
          </li>
          <li>
            <Link className="hover:text-blue-600 transition" to="/">
              Terms &amp; Conditions
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;