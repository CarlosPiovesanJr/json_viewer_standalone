import { Input, InputGroup, InputLeftElement, useColorModeValue, Box } from '@chakra-ui/react';
import { SearchIcon } from '@chakra-ui/icons';
import React from 'react';

interface SearchInputProps {
  value: string;
  onChange: (_value: string) => void;
}

const SearchInput: React.FC<SearchInputProps> = ({ value, onChange }) => {
  const cardBgColor = useColorModeValue('soft.card.light', 'soft.card.dark');
  const textColor = useColorModeValue('soft.text.light', 'soft.text.dark');
  const borderColor = useColorModeValue('soft.border.light', 'soft.border.dark');
  const secondaryTextColor = useColorModeValue('soft.textSecondary.light', 'soft.textSecondary.dark');

  return (
    <Box 
      bg={cardBgColor}
      borderRadius="softLg"
      shadow="soft"
      border="1px solid"
      borderColor={borderColor}
      overflow="hidden"
      transition="all 0.2s"
      _hover={{ shadow: "softLg" }}
      _focusWithin={{
        shadow: "softXl",
        borderColor: "brand.300",
      }}
    >
      <InputGroup size="md">
        <InputLeftElement pointerEvents='none' ml={2}>
          <SearchIcon color={secondaryTextColor} boxSize={4} />
        </InputLeftElement>
        <Input
          placeholder="Busque por campo, valor ou caminho..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          bg="transparent"
          color={textColor}
          border="none"
          borderRadius="softLg"
          pl={10}
          pr={4}
          py={4}
          fontSize="sm"
          _hover={{ borderColor: 'transparent' }}
          _focus={{ 
            borderColor: 'transparent',
            boxShadow: 'none',
          }}
          _placeholder={{
            color: secondaryTextColor,
            fontSize: "xs"
          }}
        />
      </InputGroup>
    </Box>
  );
};

export default SearchInput;