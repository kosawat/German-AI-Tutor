import { Language } from "@/types";

type HeaderProps = {
  language: Language;
  onLanguageChange: (lang: Language) => void;
};
const Header = ({ language, onLanguageChange }: HeaderProps) => {
  return (
    <header className="flex items-center justify-between mb-4">
      <h1 className="text-xl font-semibold">AI Language Tutor</h1>
      <select
        value={language}
        onChange={(e) => onLanguageChange(e.target.value as Language)}
        className="border rounded px-2 py-1 text-sm"
      >
        <option value="german">🇩🇪 German</option>
        <option value="japanese">🇯🇵 Japanese</option>
      </select>
    </header>
  );
};

export default Header;
