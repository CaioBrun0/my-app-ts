import { Heading, Highlight, Stack, Text, Icon, Center } from "@chakra-ui/react"

export const Header = () => {
  return (
    <Center>
        <img src="/logo.png" alt="logo" style={{width:"40px"}} />
      <Stack>
        <Heading size="3xl" letterSpacing="tight">
          <Highlight query="Bank" styles={{ color: "teal.600" }}>
            Dio Bank
          </Highlight>
        </Heading>
      </Stack>
    </Center>

  )
}