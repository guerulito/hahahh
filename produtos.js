const produtos = [
    { id: 1, nome: "Notebook", preco: 3500 },
    { id: 2, nome: "Mouse", preco: 80 },
    { id: 3, nome: "Teclado", preco: 150 },
    { id: 4, nome: "Monitor", preco: 1200 }
  ];
  
  app.get("/produtos", (req, res) => {
    res.json(produtos);
  });
  
  app.get("/produtos/:id", (req, res) => {
    const id = Number(req.params.id);
    const produto = produtos.find(p => p.id === id);
    res.json(produto);
  });
  
  app.get("/caros", (req, res) => {
    const caros = produtos.filter(p => p.preco > 1000);
    res.json(caros);
  });
  
  app.get("/baratos", (req, res) => {
    const baratos = produtos.filter(p => p.preco < 200);
    res.json(baratos);
  });