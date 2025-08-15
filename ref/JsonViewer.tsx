import { useState, useEffect } from "react";
import {
  Box,
  Container,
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

import JsonTree from "../components/JsonTree";
import MappingPanel from "../components/MappingPanel";
import SearchInput from "../components/SearchInput";
import type { JsonPath, JsonValue } from "../types/json";
import { findAllPaths } from "../utils/findAllPaths";

function JsonViewer() {
  const [jsonInput, setJsonInput] = useState("");
  const [jsonData, setJsonData] = useState<JsonValue | null>(null);
  const [paths, setPaths] = useState<JsonPath[]>([]);
  const [selectedField, setSelectedField] = useState<JsonPath | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [collapsedNodes, setCollapsedNodes] = useState<Set<string>>(new Set());
  const [errorMessage, setErrorMessage] = useState("");

  const bgColor = useColorModeValue("#f7f7fb", "gray.900");
  const cardBgColor = useColorModeValue("white", "gray.800");
  const textColor = useColorModeValue("gray.900", "gray.100");
  const secondaryTextColor = useColorModeValue("gray.600", "gray.400");
  const borderColor = useColorModeValue("gray.200", "gray.700");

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
      } catch {}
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
    <Box minH="100vh" position="relative">
      <Box
        position="absolute"
        top="0"
        left="0"
        w="100%"
        h="32vh"
        zIndex="-1"
        bgGradient="linear(120deg, #a4508b 0%, #5f0a87 40%, #1e2a78 100%)"
        opacity={0.95}
        filter="blur(0.5px)"
      />
      <Box
        position="absolute"
        top="32vh"
        left="0"
        w="100%"
        h="calc(100vh - 32vh)"
        bg={bgColor}
        zIndex="-2"
      />
      <Container maxW={{ base: "96vw", xl: "container.lg" }} py={{ base: 3, md: 7 }} pt={{ base: 18, md: 32 }}>
        <Stack>
          <Box>
            <Heading color="white" fontSize={{ base: "lg", md: "xl", lg: "2xl" }}>
              Visualizador de JSON da Clint
            </Heading>
            <Text color="whiteAlpha.800" mt={1} fontSize={{ base: "xs", md: "sm" }}>
              Cole seu JSON para visualizar e mapear os campos
            </Text>
          </Box>
          <Flex gap={{ base: 3, md: 6 }} flexDirection={{ base: "column", md: "row" }}>
            <Stack flex="0 0 340px" minW={{ base: "100%", md: "340px" }} maxW={{ base: "100%", md: "340px" }}>
              <Box
                bg={cardBgColor}
                p={{ base: 1, md: 3 }}
                borderRadius="lg"
                shadow="lg"
                w="100%"
                border="1px solid"
                borderColor={borderColor}
              >
                <Textarea
                  value={jsonInput}
                  onChange={(e) => setJsonInput(e.target.value)}
                  placeholder="Cole seu JSON aqui..."
                  size="xs"
                  fontFamily="mono"
                  h={{ base: "80px", md: "120px" }}
                  minH="40px"
                  maxH="300px"
                  resize="vertical"
                  bg={bgColor}
                  color={textColor}
                  borderColor={borderColor}
                  _hover={{ borderColor: "purple.400" }}
                  _focus={{
                    borderColor: "purple.400",
                    boxShadow: "0 0 0 1px var(--chakra-colors-purple-400)",
                  }}
                />
                {errorMessage && (
                  <Alert status="error" mt={2} borderRadius="md">
                    <AlertIcon />
                    {errorMessage}
                  </Alert>
                )}
                <Flex mt={4} gap={2}>
                  <Button
                    colorScheme="purple"
                    size="sm"
                    flex={1}
                    onClick={analyzeJson}
                  >
                    Analisar JSON
                  </Button>
                  <Tooltip label="Limpar conteúdo" hasArrow>
                    <Button
                      colorScheme="gray"
                      size="sm"
                      px={3}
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
                      <MdCleaningServices />
                    </Button>
                  </Tooltip>
                </Flex>
              </Box>
              <MappingPanel field={selectedField} />
            </Stack>
            <Stack flex={1} minW={0}>
              <SearchInput value={searchTerm} onChange={setSearchTerm} />
              <Box
                bg={cardBgColor}
                p={{ base: 1, md: 3 }}
                borderRadius="lg"
                shadow="lg"
                w="100%"
                h={{ base: "210px", md: "510px" }}
                overflowY="auto"
                border="1px solid"
                borderColor={borderColor}
                style={{
                  resize: "vertical",
                  overflow: "auto",
                  minHeight: "100px",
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
                  />
                ) : (
                  <Text color={secondaryTextColor} textAlign="center">
                    Nenhum JSON para exibir
                  </Text>
                )}
              </Box>
            </Stack>
          </Flex>
        </Stack>
      </Container>
    </Box>
  );
}

export default JsonViewer;
