import { Moon, Sun } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu';
import { useTheme } from '../../context/Theme/use-theme';
import { AnimatePresence, motion } from 'framer-motion';

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();

  const Icon = theme === 'dark' ? Sun : Moon;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <motion.button
          layout
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          aria-label='Toggle theme'
          className='bg-green-900 rounded-xl p-2 text-white font-bold
          cursor-pointer flex items-center justify-center transition-all ease'
        >
          <AnimatePresence mode='wait' initial={false}>
            <motion.div
              key={theme}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
            >
              <Icon />
            </motion.div>
          </AnimatePresence>
        </motion.button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align='end'>
        <DropdownMenuItem onClick={() => setTheme('light')}>
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme('dark')}>
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme('system')}>
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
