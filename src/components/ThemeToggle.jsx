import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
    type="button"
      onClick={toggleTheme}
      className="p-2 rounded-lg border border-primary cursor-pointer"
    >
      {theme === 'dark'
        ? <Sun size={20} className='text-primary'/>
        : <Moon size={20} className='text-primary'/>
      }
    </button>
  );
}