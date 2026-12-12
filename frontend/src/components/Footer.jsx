import { personal } from "../data/personal";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 py-8 text-center text-sm text-slate-400">
      <p>
        &copy; {new Date().getFullYear()} {personal.name}. Built with React and Tailwind CSS.
      </p>
    </footer>
  );
}
