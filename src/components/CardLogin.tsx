import { Box, Stack, Center, ChakraProvider, defaultSystem, Input } from "@chakra-ui/react"
import { Login } from "../services/Login";
import { Button } from "../components/Button";

export const CardLogin = () => {
    return (
        <>
            <ChakraProvider value={defaultSystem}>
                <Box minHeight={"100vh"} backgroundColor={"#f1f1f8"} padding={"25px"} >
                    <Center>
                        <Box backgroundColor={"white"} borderRadius={"25px"} padding={"25px"} width={"400px"} height={"250px"} shadow={"sm"}>
                            <Center>
                                <h1 style={{ color: "black", fontSize: "30px", fontFamily: "sans-serif" }}>Login</h1>
                            </Center>

                            <Stack margin={"20px"} gap="2" height={"100px"}>
                                <Input placeholder="Email" padding={"10px"} colorPalette={"teal.600"} borderWidth={"1px"} />
                                <Input placeholder="Senha" padding={"10px"} colorPalette={"teal.600"} borderWidth={"1px"} />
                                <Center>
                                    <Button event={Login} name="Entrar" />
                                </Center>
                            </Stack>

                        </Box>
                    </Center>
                </Box>
            </ChakraProvider>
        </>

    );
}
