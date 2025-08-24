import React, { useContext } from "react";
import { Box, Text } from "@chakra-ui/react";
import { AuthContext } from "../AuthContext";
import { ThemeContext } from "../ThemeContext";

const Sidebar = () => {
  const { isLoggedIn } = useContext(AuthContext);
  const { theme } = useContext(ThemeContext);

  return (
    <Box
      display={{ base: "none", md: "block" }}
      w="200px"
      p="4"
      bg={theme === "light" ? "gray.200" : "gray.600"}
    >
      {isLoggedIn ? <Text>Welcome, User!</Text> : <Text>Please Log In</Text>}
    </Box>
  );
};

export default Sidebar;
