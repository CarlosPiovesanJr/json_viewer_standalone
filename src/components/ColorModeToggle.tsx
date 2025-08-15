import { IconButton, useColorMode, useColorModeValue, Tooltip } from '@chakra-ui/react';
import { SunIcon, MoonIcon } from '@chakra-ui/icons';

const ColorModeToggle = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');
  const hoverBg = useColorModeValue('gray.50', 'gray.700');

  return (
    <Tooltip 
      label={colorMode === 'light' ? 'Modo escuro' : 'Modo claro'} 
      hasArrow 
      placement="bottom"
    >
      <IconButton
        aria-label={colorMode === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}
        icon={colorMode === 'light' ? <MoonIcon /> : <SunIcon />}
        onClick={toggleColorMode}
        size="md"
        variant="outline"
        bg={bgColor}
        borderColor={borderColor}
        _hover={{
          bg: hoverBg,
          transform: 'translateY(-1px)',
          shadow: 'md'
        }}
        _active={{
          transform: 'scale(0.95)'
        }}
        borderRadius="soft"
        transition="all 0.2s"
      />
    </Tooltip>
  );
};

export default ColorModeToggle;