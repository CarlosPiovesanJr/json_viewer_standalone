import { useState, useEffect } from "react";
import {
  Box,
  Heading,
  Text,
  Textarea,
  Button,
  Flex,
  Stack,
  Alert,
  AlertIcon,
  useColorModeValue,
  Tooltip,
} from "@chakra-ui/react";
import { MdCleaningServices } from "react-icons/md";

import JsonTree from "@/components/JsonTree";
import MappingPanel from "@/components/MappingPanel";
import SearchInput from "@/components/SearchInput";
import ColorModeToggle from "@/components/ColorModeToggle";
import type { JsonPath, JsonValue } from "@/types/json";
import { findAllPaths } from "@/utils/findAllPaths";
import { treeNavigation } from "@/utils/treeNavigation";

function JsonViewer() {
  const [jsonInput, setJsonInput] = useState("");
  const [jsonData, setJsonData] = useState<JsonValue | null>(null);
  const [paths, setPaths] = useState<JsonPath[]>([]);
  const [selectedField, setSelectedField] = useState<JsonPath | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [collapsedNodes, setCollapsedNodes] = useState<Set<string>>(new Set());
  const [errorMessage, setErrorMessage] = useState("");
  const [highlightedField, setHighlightedField] = useState<string | null>(null);

  const bgColor = useColorModeValue("soft.bg.light", "soft.bg.dark");
  const textColor = useColorModeValue("soft.text.light", "soft.text.dark");
  const secondaryTextColor = useColorModeValue("soft.textSecondary.light", "soft.textSecondary.dark");
  const borderColor = useColorModeValue("soft.border.light", "soft.border.dark");
  const cardBgColor = useColorModeValue("soft.card.light", "soft.card.dark");
  const hoverBgColor = useColorModeValue("soft.hover.light", "soft.hover.dark");
  const headerBgColor = useColorModeValue("soft.headerBg.light", "soft.headerBg.dark");
  const sidebarBgColor = useColorModeValue("soft.sidebarBg.light", "soft.sidebarBg.dark");

  useEffect(() => {
    const saved = localStorage.getItem("jsonviewer_input");
    if (saved) {
      setJsonInput(JSON.stringify(JSON.parse(saved), null, 2));
    }
    const savedData = localStorage.getItem("jsonviewer_data");
    const savedPaths = localStorage.getItem("jsonviewer_paths");
    if (savedData && savedPaths) {
      try {
        setJsonData(JSON.parse(savedData));
        setPaths(JSON.parse(savedPaths));
      } catch {
        // Ignore parsing errors for saved data
      }
    }
  }, []);

  useEffect(() => {
    if (jsonInput) {
      localStorage.setItem("jsonviewer_input", jsonInput);
    }
  }, [jsonInput]);

  useEffect(() => {
    if (jsonData) {
      localStorage.setItem("jsonviewer_data", JSON.stringify(jsonData));
    }
  }, [jsonData]);

  useEffect(() => {
    if (paths && paths.length > 0) {
      localStorage.setItem("jsonviewer_paths", JSON.stringify(paths));
    }
  }, [paths]);

  const analyzeJson = () => {
    try {
      const parsedData = JSON.parse(jsonInput);
      const newPaths = findAllPaths(parsedData);
      setJsonData(parsedData);
      setPaths(newPaths);
      setCollapsedNodes(new Set());
      setErrorMessage("");
      localStorage.setItem("jsonviewer_data", JSON.stringify(parsedData));
      localStorage.setItem("jsonviewer_paths", JSON.stringify(newPaths));
    } catch (error) {
      setErrorMessage("JSON inválido");
    }
  };

  const handleFieldSelect = (path: string) => {
    const field = paths.find((p) => p.caminho === path);
    if (field) {
      setSelectedField(field);
    }
  };

  const handleNavigateToField = (path: string) => {
    // 1. Limpa a busca
    setSearchTerm("");
    
    // 2. Expande todos os caminhos necessários
    const newExpanded = treeNavigation.expandPathToField(path, collapsedNodes);
    setCollapsedNodes(newExpanded);
    
    // 3. Seleciona o campo
    handleFieldSelect(path);
    
    // 4. Destaca o campo temporariamente
    setHighlightedField(path);
    
    // 5. Remove o destaque após 3 segundos
    setTimeout(() => {
      setHighlightedField(null);
    }, 3000);
    
    // 6. Scroll suave até o elemento dentro do container da tree
    setTimeout(() => {
      const element = document.querySelector(`[data-path="${path}"]`);
      const treeContainer = element?.closest('[data-tree-container]');
      
      if (element && treeContainer) {
        const containerRect = treeContainer.getBoundingClientRect();
        const elementRect = element.getBoundingClientRect();
        
        // Calcula a posição relativa do elemento dentro do container
        const scrollTop = treeContainer.scrollTop + 
          (elementRect.top - containerRect.top) - 
          (containerRect.height / 2) + 
          (elementRect.height / 2);
        
        treeContainer.scrollTo({
          top: scrollTop,
          behavior: 'smooth'
        });
      }
    }, 200); // Aumentado delay para garantir que a tree foi re-renderizada
  };

  const toggleCollapse = (path: string) => {
    setCollapsedNodes((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(path)) {
        newSet.delete(path);
      } else {
        newSet.add(path);
      }
      return newSet;
    });
  };

  return (
    <Box minH="100vh" bg={bgColor} display="flex" flexDirection="column">
      {/* Header minimalista */}
      <Box 
        bg={headerBgColor} 
        borderBottom="1px solid" 
        borderColor={borderColor}
        px={{ base: 4, lg: 6 }}
        py={{ base: 3, lg: 4 }}
        shadow="header"
      >
        <Flex justify="space-between" align="center">
          <Stack spacing={0.5}>
            <Heading color={textColor} fontSize={{ base: "lg", md: "xl" }} fontWeight="600">
              JSON Viewer
            </Heading>
            <Text color={secondaryTextColor} fontSize="xs">
              Visualize e mapeie estruturas JSON de forma intuitiva
            </Text>
          </Stack>
          <ColorModeToggle />
        </Flex>
      </Box>

      {/* Layout principal fullscreen */}
      <Flex flex={1} overflow="hidden" direction={{ base: "column", lg: "row" }}>
        {/* Sidebar esquerda - 25% da tela */}
        <Box 
          w={{ base: "100%", lg: "25%" }} 
          minW={{ base: "auto", lg: "350px" }}
          maxW={{ base: "100%", lg: "450px" }}
          display="flex"
          flexDirection="column"
          borderBottom={{ base: "1px solid", lg: "none" }}
          borderColor={borderColor}
          bg={sidebarBgColor}
          maxH={{ base: "50vh", lg: "auto" }}
        >
          <Stack spacing={4} p={{ base: 4, lg: 6 }} flex={1}>
            {/* Input JSON */}
            <Box>
              <Text fontSize="xs" fontWeight="semibold" color={textColor} mb={3}>
                Cole seu JSON
              </Text>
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
                <Textarea
                  value={jsonInput}
                  onChange={(e) => setJsonInput(e.target.value)}
                  placeholder="Cole ou digite seu JSON aqui..."
                  fontFamily="mono"
                  fontSize="xs"
                  h="150px"
                  resize="vertical"
                  bg="transparent"
                  color={textColor}
                  border="none"
                  borderRadius="softLg"
                  _hover={{ borderColor: "brand.300" }}
                  _focus={{
                    borderColor: "brand.400",
                    boxShadow: "0 0 0 3px rgba(102, 126, 234, 0.1)",
                  }}
                  p={4}
                />
              </Box>
              
              {errorMessage && (
                <Alert status="error" mt={4} borderRadius="soft" bg="red.50" border="1px solid" borderColor="red.200">
                  <AlertIcon color="red.500" />
                  <Text color="red.700" fontSize="sm">{errorMessage}</Text>
                </Alert>
              )}

              <Flex mt={4} gap={2}>
                <Button
                  colorScheme="brand"
                  size="sm"
                  flex={1}
                  fontSize="sm"
                  onClick={analyzeJson}
                  borderRadius="soft"
                  fontWeight="medium"
                  _hover={{ transform: "translateY(-1px)", shadow: "softLg" }}
                  transition="all 0.2s"
                >
                  Analisar JSON
                </Button>
                <Tooltip label="Limpar tudo" hasArrow placement="top">
                  <Button
                    variant="outline"
                    size="sm"
                    px={3}
                    borderRadius="soft"
                    borderColor={borderColor}
                    color={secondaryTextColor}
                    _hover={{ 
                      bg: hoverBgColor,
                      transform: "translateY(-1px)",
                      borderColor: "brand.300"
                    }}
                    transition="all 0.2s"
                    onClick={() => {
                      setJsonInput("");
                      setJsonData(null);
                      setPaths([]);
                      setCollapsedNodes(new Set());
                      setSelectedField(null);
                      setErrorMessage("");
                      localStorage.removeItem("jsonviewer_input");
                      localStorage.removeItem("jsonviewer_data");
                      localStorage.removeItem("jsonviewer_paths");
                    }}
                  >
                    <MdCleaningServices size={18} />
                  </Button>
                </Tooltip>
              </Flex>
            </Box>

            {/* Mapping Panel */}
            <Box flex={1}>
              <MappingPanel field={selectedField} />
            </Box>
          </Stack>
        </Box>

        {/* Separador vertical */}
        <Box
          w="1px"
          bg={borderColor}
          mx="0"
          my="20px"
          display={{ base: "none", lg: "block" }}
        />

        {/* Área principal - 75% da tela */}
        <Box flex={1} display="flex" flexDirection="column" overflow="hidden">
          <Stack spacing={4} p={{ base: 4, lg: 6 }} flex={1} minH={0}>
            {/* Search */}
            <Box>
              <Text fontSize="xs" fontWeight="semibold" color={textColor} mb={3}>
                Explorar estrutura
              </Text>
              <SearchInput value={searchTerm} onChange={setSearchTerm} />
            </Box>

            {/* Tree View */}
            <Box 
              bg={cardBgColor}
              borderRadius="softLg"
              shadow="soft"
              border="1px solid"
              borderColor={borderColor}
              overflow="hidden"
              display="flex"
              flexDirection="column"
              transition="all 0.2s"
              _hover={{ shadow: "softLg" }}
              h={{ base: "300px", lg: "calc(100vh - 220px)" }}
              maxH="calc(100vh - 220px)"
            >
              <Box 
                flex={1}
                overflowY="auto"
                p={4}
                data-tree-container
                css={{
                  '&::-webkit-scrollbar': {
                    width: '6px',
                  },
                  '&::-webkit-scrollbar-track': {
                    background: '#f1f1f1',
                    borderRadius: '3px',
                  },
                  '&::-webkit-scrollbar-thumb': {
                    background: '#d1d5db',
                    borderRadius: '3px',
                  },
                  '&::-webkit-scrollbar-thumb:hover': {
                    background: '#9ca3af',
                  },
                }}
              >
                {jsonData ? (
                  <JsonTree
                    data={jsonData}
                    paths={paths}
                    search={searchTerm}
                    collapsedNodes={collapsedNodes}
                    toggleCollapse={toggleCollapse}
                    onSelect={handleFieldSelect}
                    onNavigateToField={handleNavigateToField}
                    highlightedField={highlightedField}
                  />
                ) : (
                  <Stack align="center" justify="center" h="full" spacing={4} textAlign="center">
                    <Text color={secondaryTextColor} fontSize="lg">
                      Nenhum JSON analisado ainda
                    </Text>
                    <Text color={secondaryTextColor} fontSize="sm">
                      Cole um JSON na área ao lado e clique em "Analisar"
                    </Text>
                  </Stack>
                )}
              </Box>
            </Box>
          </Stack>
        </Box>
      </Flex>
    </Box>
  );
}

export default JsonViewer;