import { ChakraProvider, extendTheme } from '@chakra-ui/react'
import JsonViewer from '@/pages/JsonViewer'

const theme = extendTheme({
  config: {
    initialColorMode: 'light',
    useSystemColorMode: false,
  },
  styles: {
    global: (props: any) => ({
      body: {
        bg: props.colorMode === 'dark' ? 'slate.900' : 'slate.50',
        fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        lineHeight: '1.6',
        transition: 'background-color 0.2s',
      },
    }),
  },
  fonts: {
    heading: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    body: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    mono: '"JetBrains Mono", "SF Mono", "Monaco", "Inconsolata", "Roboto Mono", monospace',
  },
  colors: {
    brand: {
      50: '#faf5ff',
      100: '#f3e8ff',
      200: '#e9d5ff',
      300: '#d8b4fe',
      400: '#c084fc',
      500: '#a855f7',
      600: '#9333ea',
      700: '#7c3aed',
      800: '#6b21a8',
      900: '#581c87',
    },
    slate: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a',
    },
    soft: {
      bg: {
        light: '#f8fafc',
        dark: '#0f172a'
      },
      card: {
        light: '#ffffff',
        dark: '#1e293b'
      },
      border: {
        light: '#e2e8f0',
        dark: '#334155'
      },
      text: {
        light: '#1e293b',
        dark: '#f1f5f9'
      },
      textSecondary: {
        light: '#64748b',
        dark: '#94a3b8'
      },
      hover: {
        light: '#f1f5f9',
        dark: '#334155'
      },
      accent: {
        light: '#a855f7',
        dark: '#c084fc'
      },
      headerBg: {
        light: '#f1f5f9',
        dark: '#1e293b'
      },
      sidebarBg: {
        light: '#f8fafc',
        dark: '#0f172a'
      },
    },
  },
  shadows: {
    soft: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    softLg: '0 4px 12px 0 rgba(0, 0, 0, 0.1), 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
    softXl: '0 8px 25px 0 rgba(0, 0, 0, 0.08), 0 4px 8px 0 rgba(0, 0, 0, 0.06)',
    header: '0 2px 8px 0 rgba(0, 0, 0, 0.06), 0 1px 4px 0 rgba(0, 0, 0, 0.04)',
  },
  radii: {
    soft: '12px',
    softLg: '16px',
    softXl: '20px',
  },
})

function App() {
  return (
    <ChakraProvider theme={theme}>
      <JsonViewer />
    </ChakraProvider>
  )
}

export default App