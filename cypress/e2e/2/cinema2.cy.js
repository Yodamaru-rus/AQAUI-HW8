const data = require("../fixtures/example.json");
it("test", ()=>{
    let move;

    const admins = data.admins;
    const seat = data.seats;

    cy.visit(`${admins[0].path}`);
    cy.get('input[name="email"]').type(`${admins[0].login}`);
    cy.get('input[name="password"]').type(`${admins[0].pass}`);
    cy.get('.login__button').click(); 
    
    cy.get('.conf-step__movie-title').then(($div) => {
      move = $div.text();
    });


    cy.visit("/");
    cy.get('.page-nav__day:nth-child(4)').click();

    cy.contains('.movie__title', 'Достать ножи')     
        .parents('.movie')                              
        .find('.movie-seances__time')                  
        .click();  
    seat.forEach((admin)=>{
        cy.get(`.buying-scheme__wrapper >:nth-child(${admin.row}) >:nth-child(${admin.seat})`).click();
    })
    cy.get(".acceptin-button").click();
    cy.contains("Вы выбрали билеты:").should('be.visible');
    cy.contains("Достать ножи").should('be.visible');
})