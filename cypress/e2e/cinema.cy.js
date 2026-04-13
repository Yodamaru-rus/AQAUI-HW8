const data = require("../fixtures/example.json");
it("test", ()=>{
    cy.visit("/");
    cy.contains("Идёмвкино").should('be.visible');
})

it("test", ()=>{
    const admins = data.admins;
    admins.forEach((admin)=>{
            cy.visit(`${admin.path}`);
            cy.get('input[name="email"]').type(`${admin.login}`);
            cy.get('input[name="password"]').type(`${admin.pass}`);
            cy.get('.login__button').click(); 
            cy.contains("Управление залами").should('be.visible');
        })
})
