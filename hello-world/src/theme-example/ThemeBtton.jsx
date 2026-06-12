import {useContext} from 'react'
import { ThemeContext } from './UseContex';

export const ThemeBtton = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <div>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        style={{
          backgroundColor: theme === 'light' ? 'white' : 'black',
          color: theme === 'light' ? 'black' : 'white',

        }}>Current Theme: {theme} </button>
    </div>
  )
}

