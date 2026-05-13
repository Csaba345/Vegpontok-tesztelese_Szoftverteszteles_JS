const VEGPONT = "https://fakestoreapi.com/products";
const OLDAL = "https://frnc36.github.io/fakesStore2/"


describe('passes', () => {
  it('passes', () => {
    cy.visit(OLDAL)
  })
})

describe('termékek megjelenítése',()=>{
  it('passes',()=>{
    cy.visit('https://frnc36.github.io/fakesStore2/')
    cy.get('#termekek').click()
    cy.get('.card').should('have.length.greaterThan',0)
  })
})

describe("termékek lekérése végpontról",()=>{
  it("megjeleníti a termékek",()=>{
    cy.intercept("GET", VEGPONT).as("getProducts")
    cy.visit(OLDAL)
    cy.get("#termekek").click()
    cy.wait("@getProducts")
    cy.get(".card").should('have.length.greaterThan', 0)

  })
  
})
describe("termékek lekérése végpontról",()=>{
  it("hálózati válasz",()=>{
    cy.intercept("GET", VEGPONT).as("getProducts")
    cy.visit(OLDAL)
    cy.get("#termekek").click()
    cy.wait("@getProducts")
  })
  it("megjeleníti a termékek", ()=>{
    cy.intercept("GET", VEGPONT).as("getProducts")

    cy.visit(OLDAL)
    cy.get("#termekek").click()

    cy.wait("@getProducts")
    cy.get(".card").should('have.length.greaterThan', 0)

  })
  describe("Termékek teszt", () => {

  beforeEach(() => {
    cy.intercept("GET", VEGPONT).as("getProducts")
  })

  it("Betölti a termékeket", () => {
    cy.visit(OLDAL)
    cy.get("#termekek").click()

    cy.wait("@getProducts")
      .its("response.statusCode")
      .should("eq", 200)

    cy.get(".card").should("have.length.greaterThan", 0)
  })
it("404 – termékek nem találhatók", () => {
  cy.intercept("GET", "**/products*", {
    statusCode: 404,
    body: { error: "Not found" }
  }).as("getProducts")

  cy.visit(OLDAL)
  cy.get("#termekek").click()

  cy.wait("@getProducts")
    .its("response.statusCode")
    .should("eq", 404)

  cy.get(".error-message")
    .should("contain", "Nem található")
})

})

})
