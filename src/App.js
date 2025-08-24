import React from "react";
import { ChakraProvider, Flex } from "@chakra-ui/react";
import { AuthProvider } from "./AuthContext";
import { ThemeProvider } from "./ThemeContext";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import Footer from "./components/Footer";

function AppContent() {
  return (
    <>
      <Navbar />
      <Flex>
        <Sidebar />
        <MainContent />
      </Flex>
      <Footer />
    </>
  );
}

function App() {
  return (
    <ChakraProvider>
      <AuthProvider>
        <ThemeProvider>
          <AppContent />
        </ThemeProvider>
      </AuthProvider>
    </ChakraProvider>
  );
}

export default App;
