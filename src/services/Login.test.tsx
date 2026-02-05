import { Login } from "./Login"
describe("login", () => {
    const mockAlert = jest.fn()
    window.alert = mockAlert
    it("Deve exibir um alert ou boas vindas", () =>{
        Login()
        expect(mockAlert).toHaveBeenCalledWith("Bem vindo ao banco DIO, Caio Bruno!")
    })
})