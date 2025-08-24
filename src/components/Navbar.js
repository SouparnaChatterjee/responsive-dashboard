import React, { useContext } from "react";
import { Flex, Button, Text } from "@chakra-ui/react";
import { AuthContext } from "../AuthContext";
import { ThemeContext } from "../ThemeContext";

const Navbar = () => {
  const { isLoggedIn, toggleAuth } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <Flex
      as="nav"
      justify="space-between"
      align="center"
      p="4"
      bg={theme === "light" ? "gray.100" : "gray.700"}
    >
      <Text fontWeight="bold">{isLoggedIn ? "Logged In" : "Logged Out"}</Text>
      <Flex gap="2">
        <Button onClick={toggleAuth} colorScheme="teal">
          {isLoggedIn ? "Logout" : "Login"}
        </Button>
        <Button onClick={toggleTheme} colorScheme="purple">
          Toggle {theme === "light" ? "Dark" : "Light"}
        </Button>
      </Flex>
    </Flex>
  );
};

export default Navbar;
