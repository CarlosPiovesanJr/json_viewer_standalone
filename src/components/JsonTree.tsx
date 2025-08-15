import React from 'react';
import {
  Box,
  Flex,
  Text,
  Stack,
  Code,
  IconButton,
  useColorModeValue
} from '@chakra-ui/react';
import { ChevronDownIcon, ChevronRightIcon } from '@chakra-ui/icons';
import type { JsonPath, JsonValue } from '@/types/json';

interface JsonTreeProps {
  data: JsonValue;
  paths: JsonPath[];
  search: string;
  collapsedNodes: Set<string>;
  toggleCollapse: (_path: string) => void;
  onSelect: (_path: string) => void;
  onNavigateToField?: (_path: string) => void;
  highlightedField?: string | null;
}

const JsonTree: React.FC<JsonTreeProps> = ({
  data,
  paths,
  search,
  collapsedNodes,
  toggleCollapse,
  onSelect,
  onNavigateToField,
  highlightedField
}) => {

  const cardBgColor = useColorModeValue('soft.card.light', 'soft.card.dark');
  const textColor = useColorModeValue('soft.text.light', 'soft.text.dark');
  const secondaryTextColor = useColorModeValue('soft.textSecondary.light', 'soft.textSecondary.dark');
  const borderColor = useColorModeValue('soft.border.light', 'soft.border.dark');
  const hoverBgColor = useColorModeValue('soft.hover.light', 'soft.hover.dark');
  const codeBgColor = useColorModeValue('#f8fafc', 'slate.700');

  const TreeLineWrapper = ({
    children,
    showLine,
    isLast
  }: {
    children: React.ReactNode;
    showLine: boolean;
    isLast: boolean;
  }) => (
    <Box position="relative" pl={6}>
      {showLine && (
        <Box position="absolute" top={0} left={0} h="100%" w="24px" zIndex={0}>
          <Box
            position="absolute"
            left="11px"
            top={isLast ? '20px' : 0}
            bottom={isLast ? 'auto' : 0}
            h={isLast ? '20px' : '100%'}
            w="2px"
            bg={borderColor}
            opacity={0.4}
            borderRadius="1px"
          />
          <Box
            position="absolute"
            left="11px"
            top="20px"
            w="12px"
            h="2px"
            bg={borderColor}
            opacity={0.4}
            borderRadius="1px"
          />
        </Box>
      )}
      {children}
    </Box>
  );

  const renderJsonNode = (
    obj: JsonValue,
    level = 0,
    currentPath = ''
  ): React.ReactNode => {
    if (!obj || typeof obj !== 'object') return null;

    if (Array.isArray(obj)) {
      return obj.map((item, index) => {
        const path = currentPath ? `${currentPath}[${index}]` : `[${index}]`;
        const isObject = typeof item === 'object' && item !== null;
        const indent = level * 16;
        const isCollapsed = collapsedNodes.has(path);
        const last = index === obj.length - 1;
        const isHighlighted = highlightedField === path;

        return (
          <TreeLineWrapper key={path} showLine={level > 0} isLast={last}>
            <Box ml={`${indent}px`}>
              <Flex
                align="center"
                py={2}
                px={3}
                _hover={{ 
                  bg: hoverBgColor,
                  borderRadius: "soft",
                  transform: "translateX(2px)",
                }}
                cursor="pointer"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onSelect(path);
                }}
                position="relative"
                zIndex={1}
                borderRadius="soft"
                transition="all 0.2s ease"
                mb={1}
                bg={isHighlighted ? "yellow.100" : "transparent"}
                boxShadow={isHighlighted ? "0 0 0 2px #fbbf24" : "none"}
                data-path={path}
              >
                {isObject && (
                  <IconButton
                    aria-label={isCollapsed ? 'Expandir' : 'Recolher'}
                    icon={isCollapsed ? <ChevronRightIcon /> : <ChevronDownIcon />}
                    size="sm"
                    variant="ghost"
                    color={secondaryTextColor}
                    mr={3}
                    minW="28px"
                    h="28px"
                    borderRadius="soft"
                    _hover={{ 
                      bg: "brand.50",
                      color: "brand.500",
                      transform: "scale(1.05)"
                    }}
                    _active={{
                      bg: "brand.100",
                      transform: "scale(0.95)"
                    }}
                    transition="all 0.15s"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleCollapse(path);
                    }}
                  />
                )}
                <Text fontSize="sm" fontWeight="semibold" color={textColor}>
                  [{index}]
                </Text>
                {!isObject && (
                  <>
                    <Text fontSize="sm" color={secondaryTextColor} mx={2}>
                      :
                    </Text>
                    <Text fontSize="sm" color={textColor} fontFamily="mono" flex={1} isTruncated>
                      {String(item)}
                    </Text>
                    <Code 
                      ml={3} 
                      fontSize="xs" 
                      bg={codeBgColor} 
                      color="brand.600"
                      px={2}
                      py={1}
                      borderRadius="soft"
                      border="1px solid"
                      borderColor="brand.200"
                      fontWeight="medium"
                    >
                      {typeof item}
                    </Code>
                  </>
                )}
                {isObject && (
                  <Text fontSize="xs" color={secondaryTextColor} ml={2} fontWeight="medium">
                    {Array.isArray(item)
                      ? `[${item.length} itens]`
                      : `{${Object.keys(item).length} campos}`}
                  </Text>
                )}
              </Flex>
              {isObject && !isCollapsed && renderJsonNode(item, level + 1, path)}
            </Box>
          </TreeLineWrapper>
        );
      });
    }

    const entries = Object.entries(obj);
    return entries.map(([key, value], idx) => {
      const path = currentPath ? `${currentPath}.${key}` : key;
      const isObject = typeof value === 'object' && value !== null;
      const indent = level * 16;
      const isCollapsed = collapsedNodes.has(path);
      const last = idx === entries.length - 1;
      const isHighlighted = highlightedField === path;

      return (
        <TreeLineWrapper key={path} showLine={level > 0} isLast={last}>
          <Box ml={`${indent}px`}>
            <Flex
              align="center"
              py={3}
              px={4}
              _hover={{ 
                bg: hoverBgColor,
                borderRadius: "soft",
                transform: "translateX(2px)",
              }}
              cursor="pointer"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onSelect(path);
              }}
              position="relative"
              zIndex={1}
              borderRadius="soft"
              transition="all 0.2s ease"
              mb={1}
              bg={isHighlighted ? "yellow.100" : "transparent"}
              boxShadow={isHighlighted ? "0 0 0 2px #fbbf24" : "none"}
              data-path={path}
            >
              {isObject && (
                <IconButton
                  aria-label={isCollapsed ? 'Expandir' : 'Recolher'}
                  icon={isCollapsed ? <ChevronRightIcon /> : <ChevronDownIcon />}
                  size="sm"
                  variant="ghost"
                  color={secondaryTextColor}
                  mr={3}
                  minW="32px"
                  h="32px"
                  borderRadius="soft"
                  _hover={{ 
                    bg: "brand.50",
                    color: "brand.500",
                    transform: "scale(1.05)"
                  }}
                  _active={{
                    bg: "brand.100",
                    transform: "scale(0.95)"
                  }}
                  transition="all 0.15s"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleCollapse(path);
                  }}
                />
              )}
              <Text fontSize="md" fontWeight="semibold" color={textColor}>
                {key}
              </Text>
              {!isObject && (
                <>
                  <Text fontSize="md" color={secondaryTextColor} mx={3}>
                    :
                  </Text>
                  <Text fontSize="md" color={textColor} fontFamily="mono" flex={1} isTruncated>
                    {String(value)}
                  </Text>
                  <Code 
                    ml={2} 
                    fontSize="2xs" 
                    bg={codeBgColor} 
                    color="brand.600"
                    px={2}
                    py={1}
                    borderRadius="soft"
                    border="1px solid"
                    borderColor="brand.200"
                    fontWeight="medium"
                  >
                    {typeof value}
                  </Code>
                </>
              )}
              {isObject && (
                <Text fontSize="sm" color={secondaryTextColor} ml={3} fontWeight="medium">
                  {Array.isArray(value)
                    ? `[${value.length} itens]`
                    : `{${Object.keys(value).length} campos}`}
                </Text>
              )}
            </Flex>
            {isObject && !isCollapsed && renderJsonNode(value, level + 1, path)}
          </Box>
        </TreeLineWrapper>
      );
    });
  };

  const renderFilteredJson = (obj: JsonValue, term: string) => {
    if (!term) return renderJsonNode(obj);

    const matchingPaths = paths.filter(
      (p) =>
        p.caminho.toLowerCase().includes(term.toLowerCase()) ||
        String(p.valor).toLowerCase().includes(term.toLowerCase()) ||
        p.nome.toLowerCase().includes(term.toLowerCase())
    );

    if (matchingPaths.length === 0) {
      return (
        <Text color={secondaryTextColor} textAlign="center">
          Nenhum resultado encontrado
        </Text>
      );
    }

    return (
      <Stack spacing={3}>
        {matchingPaths.map((path) => (
          <Box
            key={path.caminho}
            p={4}
            bg={cardBgColor}
            borderRadius="softLg"
            border="1px solid"
            borderColor={borderColor}
            shadow="soft"
            _hover={{ 
              bg: hoverBgColor,
              shadow: "softLg",
              transform: "translateY(-1px)"
            }}
            cursor="pointer"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (onNavigateToField) {
                onNavigateToField(path.caminho);
              } else {
                onSelect(path.caminho);
              }
            }}
            transition="all 0.2s ease"
          >
            <Stack spacing={2}>
              <Text fontSize="sm" color={textColor} fontWeight="semibold">
                {path.nome}
              </Text>
              <Text fontSize="xs" color={secondaryTextColor} fontFamily="mono">
                {path.caminho}
              </Text>
              <Flex align="center" gap={2} wrap="wrap">
                <Text fontSize="xs" color={textColor} fontFamily="mono" isTruncated maxW="180px">
                  {String(path.valor)}
                </Text>
                <Code 
                  fontSize="2xs" 
                  bg={codeBgColor} 
                  color="brand.600"
                  px={1}
                  py={0.5}
                  borderRadius="soft"
                  border="1px solid"
                  borderColor="brand.200"
                  fontWeight="medium"
                >
                  {path.tipo}
                </Code>
              </Flex>
            </Stack>
          </Box>
        ))}
      </Stack>
    );
  };

  return <>{data && renderFilteredJson(data, search)}</>;
};

export default JsonTree;