/**
 * ThemeSwitcher component - Dropdown for selecting themes
 */

import { useTheme } from '../contexts/ThemeContext';

function ThemeSwitcher() {
  const { theme, themeConfig, setTheme, themeNames } = useTheme();

  return (
    <div className="flex flex-col">
      <label htmlFor="theme-select" className="text-sm font-medium mb-1" style={{ color: themeConfig.textSecondary }}>
        Theme
      </label>
      <select
        id="theme-select"
        value={theme}
        onChange={(e) => setTheme(e.target.value)}
        className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-white text-gray-900 shadow-sm hover:border-primary-400 min-w-[140px]"
        style={{
          borderColor: themeConfig.border.includes('border-') ? undefined : '#e5e7eb',
        }}
      >
        {Object.keys(themeNames).map((themeKey) => (
          <option key={themeKey} value={themeKey}>
            {themeNames[themeKey].name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default ThemeSwitcher;

