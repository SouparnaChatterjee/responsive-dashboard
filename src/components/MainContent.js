import React, { useContext } from "react";
import { SimpleGrid, Box } from "@chakra-ui/react";
import { ThemeContext } from "../ThemeContext";

const MainContent = () => {
  const { theme } = useContext(ThemeContext);
  const products = ["Product 1", "Product 2", "Product 3", "Product 4", "Product 5", "Product 6"];

  return (
    <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="4" p="4">
      {products.map((product) => (
        <Box
          key={product}
          p="4"
          borderRadius="md"
          bg={theme === "light" ? "gray.100" : "gray.700"}
          color={theme === "light" ? "black" : "white"}
          shadow="md"
        >
          {product}
        </Box>
      ))}
    </SimpleGrid>
  );
};

export default MainContent;
