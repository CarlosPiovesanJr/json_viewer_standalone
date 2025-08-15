import { Box, Code, Stack, Text, useColorModeValue, IconButton, useToast, Tooltip, Flex } from '@chakra-ui/react';
import { CopyIcon } from '@chakra-ui/icons';
import React, { useState } from 'react';
import type { JsonPath } from '@/types/json';

interface MappingPanelProps {
  field: JsonPath | null;
}

const MappingPanel: React.FC<MappingPanelProps> = ({ field }) => {
  const cardBgColor = useColorModeValue('soft.card.light', 'soft.card.dark');
  const textColor = useColorModeValue('soft.text.light', 'soft.text.dark');
  const secondaryTextColor = useColorModeValue('soft.textSecondary.light', 'soft.textSecondary.dark');
  const borderColor = useColorModeValue('soft.border.light', 'soft.border.dark');
  const codeBgColor = useColorModeValue('#f8fafc', 'slate.700');
  const toast = useToast();
  const [copying, setCopying] = useState(false);

  const mapeamentoClint = field ? field.caminho.replace(/^body\./, '') : '';

  const handleCopy = async () => {
    if (!mapeamentoClint) return;
    setCopying(true);
    try {
      await navigator.clipboard.writeText(mapeamentoClint);
      toast({ title: 'Copiado!', status: 'success', duration: 1200 });
    } catch {
      toast({ title: 'Erro ao copiar', status: 'error', duration: 1200 });
    }
    setCopying(false);
  };

  return (
    <Box>
      <Text fontSize="xs" fontWeight="semibold" color={textColor} mb={3}>
        Detalhes do Campo
      </Text>

      {field ? (
        <Box
          bg={cardBgColor}
          borderRadius="softLg"
          shadow="soft"
          border="1px solid"
          borderColor={borderColor}
          overflow="hidden"
          transition="all 0.2s"
          _hover={{ shadow: "softLg" }}
        >
          <Stack spacing={4} p={4}>
            <Box>
              <Text fontSize="xs" fontWeight="semibold" color={secondaryTextColor} mb={2} textTransform="uppercase" letterSpacing="wide">
                Nome do Campo
              </Text>
              <Code
                p={2}
                bg={codeBgColor}
                color={textColor}
                fontSize="xs"
                whiteSpace="pre-wrap"
                wordBreak="break-all"
                borderRadius="soft"
                border="1px solid"
                borderColor={borderColor}
                fontWeight="medium"
                display="block"
                w="100%"
              >
                {field.nome}
              </Code>
            </Box>

            <Box>
              <Text fontSize="xs" fontWeight="semibold" color={secondaryTextColor} mb={2} textTransform="uppercase" letterSpacing="wide">
                Tipo
              </Text>
              <Code
                p={3}
                bg="brand.50"
                color="brand.700"
                fontSize="xs"
                borderRadius="soft"
                border="1px solid"
                borderColor="brand.200"
                fontWeight="semibold"
                display="inline-block"
              >
                {field.tipo}
              </Code>
            </Box>

            <Box>
              <Text fontSize="xs" fontWeight="semibold" color={secondaryTextColor} mb={2} textTransform="uppercase" letterSpacing="wide">
                Valor
              </Text>
              <Code
                p={2}
                bg={codeBgColor}
                color={textColor}
                fontSize="xs"
                whiteSpace="pre-wrap"
                wordBreak="break-all"
                borderRadius="soft"
                border="1px solid"
                borderColor={borderColor}
                fontFamily="mono"
                display="block"
                w="100%"
              >
                {String(field.valor)}
              </Code>
            </Box>

            <Box>
              <Text fontSize="xs" fontWeight="semibold" color={secondaryTextColor} mb={2} textTransform="uppercase" letterSpacing="wide">
                Caminho Completo
              </Text>
              <Code
                p={2}
                bg={codeBgColor}
                color={textColor}
                fontSize="xs"
                whiteSpace="pre-wrap"
                wordBreak="break-all"
                borderRadius="soft"
                border="1px solid"
                borderColor={borderColor}
                fontFamily="mono"
                display="block"
                w="100%"
              >
                {field.caminho}
              </Code>
            </Box>

            <Box>
              <Flex align="center" justify="space-between" mb={2}>
                <Text fontSize="xs" fontWeight="bold" color={secondaryTextColor} textTransform="uppercase" letterSpacing="wide">
                  Mapeamento na Clint
                </Text>
                {field && (
                  <Tooltip label="Copiar mapeamento" hasArrow placement="top">
                    <IconButton
                      aria-label="Copiar mapeamento"
                      icon={<CopyIcon />}
                      size="sm"
                      onClick={handleCopy}
                      isLoading={copying}
                      variant="outline"
                      colorScheme="brand"
                      borderRadius="soft"
                      _hover={{
                        transform: "translateY(-1px)",
                        shadow: "softLg"
                      }}
                      transition="all 0.2s"
                    />
                  </Tooltip>
                )}
              </Flex>
              <Code
                p={3}
                bg="blue.50"
                color="blue.700"
                fontSize="xs"
                whiteSpace="pre-wrap"
                wordBreak="break-all"
                borderRadius="soft"
                border="1px solid"
                borderColor="blue.200"
                fontFamily="mono"
                display="block"
                w="100%"
                fontWeight="medium"
              >
                {mapeamentoClint}
              </Code>
            </Box>
          </Stack>
        </Box>
      ) : (
        <Box
          bg={cardBgColor}
          borderRadius="softLg"
          shadow="soft"
          border="1px solid"
          borderColor={borderColor}
          p={8}
          textAlign="center"
        >
          <Text color={secondaryTextColor} fontSize="md">
            Selecione um campo na árvore JSON
          </Text>
          <Text color={secondaryTextColor} fontSize="sm" mt={2}>
            Clique em qualquer campo para ver seus detalhes aqui
          </Text>
        </Box>
      )}
    </Box>
  );
};

export default MappingPanel;
