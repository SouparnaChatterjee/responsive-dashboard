import React, { useContext } from "react";
import { Box, Text } from "@chakra-ui/react";
import { ThemeContext } from "../ThemeContext";

const Footer = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <Box
      as="footer"
      p="4"
      textAlign="center"
      bg={theme === "light" ? "gray.300" : "gray.800"}
      color={theme === "light" ? "black" : "white"}
      position="sticky"
      bottom="0"
      w="100%"
    >
      <Text>Dashboard Footer</Text>
    </Box>
  );
};

export default Footer;
