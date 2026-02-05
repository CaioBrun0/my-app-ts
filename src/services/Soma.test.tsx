import {Soma, Multiplica} from "./Soma"
describe("Soma", () => {
    it("Deve somar 1 ao número informado", () => {
        const value = Soma(1)
        expect(value).toBe(2)
    })

    it("Multiplicar um número por 2", () => {
        const value = Multiplica(2, 2)
        expect(value).toBe(4)
    } )

    it("Multiplicando número por 3", () =>{
        const value = Multiplica(2, 3)
        expect(value).toBe(6)
    })

    it("Deve informar um erro, com multiplicador diferente de 2 ou 3", () => {
        const value = Multiplica(2, 4)
        expect(value).toBe("Multiplicador não aceito")
    })
})