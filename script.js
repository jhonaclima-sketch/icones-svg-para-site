(function(){
  "use strict";

  /* ===== dados: nome, categoria, palavras-chave, desenho interno, tipo =====
     tipo "s" = traço (stroke) · "f" = preenchido (fill) · "m" = misto */
  var ICONS = [
    /* ---- Redes sociais ---- */
    ["WhatsApp","Redes sociais","whatsapp zap mensagem conversa chat","<path d=\"M20.5 11.8a8.4 8.4 0 0 1-12.4 7.4L3.6 20.4l1.3-4.3A8.4 8.4 0 1 1 20.5 11.8Z\"/><path d=\"M9.2 8.6c.2-.5.5-.5.8-.5h.6c.2 0 .4 0 .6.5l.8 1.9c.1.2 0 .4-.1.6l-.6.7c.6 1.2 1.6 2.2 2.9 2.8l.7-.6c.2-.2.4-.2.6-.1l1.9.8c.5.2.5.4.5.6v.6c0 .3-.2.7-.6.8-3.9.9-8.6-3.6-7.9-7.7.1-.2.2-.3.3-.4Z\" fill=\"currentColor\" stroke=\"none\"/>","m"],
    ["Instagram","Redes sociais","instagram foto rede social camera","<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><circle cx=\"17.3\" cy=\"6.7\" r=\"1.15\" fill=\"currentColor\" stroke=\"none\"/>","m"],
    ["Facebook","Redes sociais","facebook rede social","<path d=\"M14.5 8.2h2.3V4.8h-2.3a3.4 3.4 0 0 0-3.4 3.4v2H8.6v3.3h2.5v6.7h3.4v-6.7h2.4l.7-3.3h-3.1V8.2Z\"/>","f"],
    ["YouTube","Redes sociais","youtube video play assistir","<rect x=\"2.6\" y=\"6\" width=\"18.8\" height=\"12\" rx=\"4\"/><path d=\"M10.2 9.4v5.2L14.8 12Z\" fill=\"currentColor\" stroke=\"none\"/>","m"],
    ["TikTok","Redes sociais","tiktok video musica rede social","<path d=\"M16.6 3.5c.4 2.2 1.8 3.6 4 3.9v3c-1.5 0-2.9-.5-4-1.3v6.1a5.7 5.7 0 1 1-5.7-5.7c.3 0 .7 0 1 .1v3.1a2.7 2.7 0 1 0 1.7 2.5V3.5h3Z\"/>","f"],
    ["Telegram","Redes sociais","telegram mensagem aviao enviar","<path d=\"M21.2 3.4 2.9 10.5c-.9.4-.9 1.6.1 1.9l4.6 1.4 1.8 5.5c.3.8 1.3 1 1.9.4l2.6-2.5 4.7 3.4c.7.5 1.7.1 1.9-.7l2.5-15c.2-1-.8-1.8-1.8-1.5ZM8.8 13l9.7-6.1c.2-.1.4.2.2.3l-8.2 7.4-.3 3.1L8.8 13Z\"/>","f"],
    ["LinkedIn","Redes sociais","linkedin trabalho profissional rede","<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"4\"/><path d=\"M8 10.6V17\"/><circle cx=\"8\" cy=\"7.4\" r=\"1.15\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M11.6 17v-3.4a2.5 2.5 0 0 1 5 0V17\"/>","m"],
    ["GitHub","Redes sociais","github codigo repositorio programacao","<path d=\"M7.2 4.6 4.9 3.8c-.3 1-.2 2.2.3 3.3A8.6 8.6 0 0 0 3.8 12c0 3.9 2.6 7.1 6.2 8.2.5.1.7-.2.7-.5v-2c-2.5.6-3-1.1-3-1.1-.4-1-1-1.3-1-1.3-.8-.6.1-.6.1-.6.9.1 1.4.9 1.4.9.8 1.4 2.2 1 2.7.8.1-.6.3-1 .6-1.3-2-.2-4.1-1-4.1-4.5 0-1 .4-1.8.9-2.5-.1-.2-.4-1.1.1-2.4 0 0 .8-.2 2.5.9a8.7 8.7 0 0 1 4.6 0c1.7-1.1 2.5-.9 2.5-.9.5 1.3.2 2.2.1 2.4.6.7.9 1.5.9 2.5 0 3.5-2.1 4.3-4.1 4.5.3.3.6.8.6 1.7v2.5c0 .3.2.6.7.5a8.6 8.6 0 0 0 6.2-8.3c0-1.8-.6-3.4-1.6-4.7.5-1.1.6-2.3.3-3.3l-2.3.8a8.8 8.8 0 0 0-9.6 0Z\"/>","f"],
    ["X (Twitter)","Redes sociais","x twitter rede social","<path d=\"M4.5 3.5h3.4l4.3 5.8 5-5.8h2.3l-6.2 7.1 6.5 8.9h-3.4l-4.7-6.4-5.5 6.4H3.9l6.7-7.7Z\"/>","f"],
    ["Pinterest","Redes sociais","pinterest rede social ideia","<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12.2 7.2c-2.4 0-4 1.7-4 3.7 0 1 .4 1.9 1.2 2.2.1.1.2 0 .3-.1l.3-1c0-.2 0-.3-.1-.4-.3-.4-.5-.9-.5-1.5 0-1.9 1.4-3.2 3.3-3.2 1.8 0 3 1.1 3 2.7 0 2-.9 3.7-2.2 3.7-.7 0-1.3-.6-1.1-1.3l.4-1.8c.1-.5-.2-1-.7-1-.6 0-1 .6-1 1.4 0 .5.2.9.2.9l-.9 3.7c-.3 1.1 0 2.5 0 2.6 0 .1.1.1.2 0 .1-.1 1.2-1.5 1.6-2.9l.6-2.3c.3.6 1.2 1.1 2.1 1.1 2.8 0 4.7-2.5 4.7-5.9 0-2.6-2.2-4.5-5.2-4.5Z\" fill=\"currentColor\" stroke=\"none\"/>","m"],

    /* ---- Contato ---- */
    ["E-mail","Contato","email correio envelope carta contato","<rect x=\"3\" y=\"5.5\" width=\"18\" height=\"13\" rx=\"2.5\"/><path d=\"m4 7.5 8 6 8-6\"/>","s"],
    ["Telefone","Contato","telefone ligar chamada contato","<path d=\"M5.2 3.8h3.6l1.6 4.4-2.3 1.7a13.5 13.5 0 0 0 6 6l1.7-2.3 4.4 1.6v3.6a2 2 0 0 1-2.2 2A17.6 17.6 0 0 1 3.2 6a2 2 0 0 1 2-2.2Z\"/>","s"],
    ["Celular","Contato","celular smartphone telefone mobile","<rect x=\"7\" y=\"2.8\" width=\"10\" height=\"18.4\" rx=\"2.6\"/><path d=\"M10.8 18.6h2.4\"/>","s"],
    ["Localização","Contato","localizacao mapa pin endereco onde fica","<path d=\"M12 21.2S5 15.9 5 10.4a7 7 0 0 1 14 0C19 15.9 12 21.2 12 21.2Z\"/><circle cx=\"12\" cy=\"10.4\" r=\"2.8\"/>","s"],
    ["Relógio","Contato","relogio horario hora tempo","<circle cx=\"12\" cy=\"12\" r=\"8.6\"/><path d=\"M12 7.4V12l3.2 2\"/>","s"],
    ["Calendário","Contato","calendario data agenda dia evento","<rect x=\"3.4\" y=\"5\" width=\"17.2\" height=\"16\" rx=\"2.6\"/><path d=\"M3.4 9.8h17.2M8 3v4M16 3v4\"/>","s"],
    ["Usuário","Contato","usuario pessoa perfil conta login","<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4.6 20.4a7.6 7.6 0 0 1 14.8 0\"/>","s"],
    ["Equipe","Contato","equipe usuarios pessoas grupo time","<circle cx=\"9\" cy=\"8.6\" r=\"3.4\"/><path d=\"M2.8 19.6a6.4 6.4 0 0 1 12.4 0\"/><path d=\"M15.6 5.6a3.4 3.4 0 0 1 0 6M17.8 13.6a6.4 6.4 0 0 1 3.4 6\"/>","s"],
    ["Globo","Contato","globo mundo site internet idioma","<circle cx=\"12\" cy=\"12\" r=\"8.8\"/><path d=\"M3.2 12h17.6M12 3.2c2.4 2.4 3.6 5.4 3.6 8.8s-1.2 6.4-3.6 8.8c-2.4-2.4-3.6-5.4-3.6-8.8S9.6 5.6 12 3.2Z\"/>","s"],

    /* ---- Interface ---- */
    ["Menu","Interface","menu hamburguer navegacao abrir","<path d=\"M4 6.5h16M4 12h16M4 17.5h16\"/>","s"],
    ["Fechar","Interface","fechar x sair cancelar","<path d=\"m6 6 12 12M18 6 6 18\"/>","s"],
    ["Busca","Interface","busca pesquisar lupa procurar","<circle cx=\"11\" cy=\"11\" r=\"6.8\"/><path d=\"m20.2 20.2-4-4\"/>","s"],
    ["Início","Interface","inicio casa home pagina principal","<path d=\"m3.8 10.8 8.2-7 8.2 7\"/><path d=\"M5.8 9.4V20a1.4 1.4 0 0 0 1.4 1.4h3.6v-6h2.4v6h3.6A1.4 1.4 0 0 0 18.2 20V9.4\"/>","s"],
    ["Configurações","Interface","configuracoes engrenagem ajustes opcoes","<circle cx=\"12\" cy=\"12\" r=\"3.2\"/><path d=\"M12 2.9v3M12 18.1v3M2.9 12h3M18.1 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1\"/>","s"],
    ["Sino","Interface","sino notificacao aviso alerta","<path d=\"M6 16.6v-5.4a6 6 0 0 1 12 0v5.4l1.6 2.9H4.4Z\"/><path d=\"M10 22a2.2 2.2 0 0 0 4 0\"/>","s"],
    ["Coração","Interface","coracao favorito curtir amor like","<path d=\"M12 20.6S3.6 15.4 3.6 9.6A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8.4 3.2c0 5.8-8.4 11-8.4 11Z\"/>","s"],
    ["Estrela","Interface","estrela favorito avaliacao destaque","<path d=\"m12 3.4 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.6l5.9-.8Z\"/>","s"],
    ["Confirmado","Interface","confirmado check certo ok concluido","<circle cx=\"12\" cy=\"12\" r=\"8.8\"/><path d=\"m8.2 12.4 2.6 2.6 5-5.4\"/>","s"],
    ["Seta direita","Interface","seta direita avancar proximo ir","<path d=\"M4 12h15M13.5 6l6 6-6 6\"/>","s"],
    ["Seta para baixo","Interface","seta baixo descer baixar rolar","<path d=\"M12 4v15M6 13.5l6 6 6-6\"/>","s"],
    ["Mais","Interface","mais adicionar somar novo","<path d=\"M12 5v14M5 12h14\"/>","s"],
    ["Filtro","Interface","filtro filtrar funil ordenar","<path d=\"M4 5h16l-6.2 7.2V19l-3.6 1.8v-8.6Z\"/>","s"],
    ["Grade","Interface","grade grid blocos aplicativos","<rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.8\"/><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.8\"/><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.8\"/><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.8\"/>","s"],
    ["Lista","Interface","lista itens linhas menu","<path d=\"M9 6.5h11M9 12h11M9 17.5h11\"/><circle cx=\"4.8\" cy=\"6.5\" r=\"1.15\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"4.8\" cy=\"12\" r=\"1.15\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"4.8\" cy=\"17.5\" r=\"1.15\" fill=\"currentColor\" stroke=\"none\"/>","m"],
    ["Alerta","Interface","alerta aviso atencao erro triangulo","<path d=\"M12 4 2.8 20h18.4Z\"/><path d=\"M12 10v4.4\"/><circle cx=\"12\" cy=\"17.2\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/>","m"],
    ["Informação","Interface","informacao ajuda sobre i","<circle cx=\"12\" cy=\"12\" r=\"8.8\"/><path d=\"M12 11v5\"/><circle cx=\"12\" cy=\"7.8\" r=\"1.15\" fill=\"currentColor\" stroke=\"none\"/>","m"],

    /* ---- Comércio ---- */
    ["Carrinho","Comércio","carrinho compra loja ecommerce","<path d=\"M3 4h2.4l2.2 11.2a1.8 1.8 0 0 0 1.8 1.4h7.9a1.8 1.8 0 0 0 1.8-1.4L20.6 8H6\"/><circle cx=\"9.6\" cy=\"20.2\" r=\"1.3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"17.4\" cy=\"20.2\" r=\"1.3\" fill=\"currentColor\" stroke=\"none\"/>","m"],
    ["Sacola","Comércio","sacola compra loja bolsa shopping","<path d=\"M5.4 8h13.2l-1 12.2a1.8 1.8 0 0 1-1.8 1.6H8.2a1.8 1.8 0 0 1-1.8-1.6Z\"/><path d=\"M8.8 10.4V6.8a3.2 3.2 0 0 1 6.4 0v3.6\"/>","s"],
    ["Cartão","Comércio","cartao credito pagamento banco","<rect x=\"3\" y=\"5.6\" width=\"18\" height=\"12.8\" rx=\"2.6\"/><path d=\"M3 10h18M6.4 15h4\"/>","s"],
    ["Dinheiro","Comércio","dinheiro preco real valor cifrão pagamento","<circle cx=\"12\" cy=\"12\" r=\"8.8\"/><path d=\"M12 6.6v10.8M15.2 9.2c-.6-.8-1.8-1.3-3.2-1.3-1.9 0-3.2 1-3.2 2.4 0 3.4 6.6 1.7 6.6 4.1 0 1.4-1.5 2.4-3.4 2.4-1.5 0-2.8-.6-3.4-1.5\"/>","s"],
    ["Etiqueta","Comércio","etiqueta preco promocao tag oferta","<path d=\"M3.8 3.8h7.4L20.4 13a2 2 0 0 1 0 2.8l-4.6 4.6a2 2 0 0 1-2.8 0L3.8 11.2Z\"/><circle cx=\"8\" cy=\"8\" r=\"1.5\"/>","s"],
    ["Pacote","Comércio","pacote caixa entrega encomenda produto","<path d=\"m12 3 8.4 4.6v8.8L12 21l-8.4-4.6V7.6Z\"/><path d=\"m3.8 7.8 8.2 4.4 8.2-4.4M12 12.2V21\"/>","s"],
    ["Entrega","Comércio","entrega caminhao frete transporte delivery","<path d=\"M2.8 6.4h11.4v10H2.8zM14.2 10h3.9l3.1 3.4v3h-7\"/><circle cx=\"6.6\" cy=\"18.6\" r=\"1.9\"/><circle cx=\"17.4\" cy=\"18.6\" r=\"1.9\"/>","s"],
    ["Loja","Comércio","loja comercio vitrine negocio","<path d=\"M4.4 9.6 5.8 4h12.4l1.4 5.6a3.4 3.4 0 0 1-6.8 0 3.4 3.4 0 0 1-6.8 0 3.4 3.4 0 0 1-1.6-1.2Z\"/><path d=\"M5.4 12.4V20a1.2 1.2 0 0 0 1.2 1.2h10.8A1.2 1.2 0 0 0 18.6 20v-7.6M9.6 21.2v-5.4h4.8v5.4\"/>","s"],
    ["Presente","Comércio","presente gift aniversario caixa","<rect x=\"4\" y=\"10\" width=\"16\" height=\"4\" rx=\"1\"/><path d=\"M6 14v6.4A1.4 1.4 0 0 0 7.4 21.8h9.2A1.4 1.4 0 0 0 18 20.4V14M12 10v11.8M12 10a3.4 3.4 0 1 1 3.4-3.4C15.4 9 12 10 12 10Zm0 0a3.4 3.4 0 1 0-3.4-3.4C8.6 9 12 10 12 10Z\"/>","s"],
    ["Desconto","Comércio","desconto porcentagem promocao oferta percentual","<path d=\"M18.6 5.4 5.4 18.6\"/><circle cx=\"7.6\" cy=\"7.6\" r=\"2.8\"/><circle cx=\"16.4\" cy=\"16.4\" r=\"2.8\"/>","s"],

    /* ---- Mídia ---- */
    ["Play","Mídia","play reproduzir video assistir tocar","<circle cx=\"12\" cy=\"12\" r=\"8.8\"/><path d=\"M10 8.6v6.8L15.6 12Z\" fill=\"currentColor\" stroke=\"none\"/>","m"],
    ["Pausar","Mídia","pausar pause parar video","<circle cx=\"12\" cy=\"12\" r=\"8.8\"/><path d=\"M9.6 8.8v6.4M14.4 8.8v6.4\"/>","s"],
    ["Câmera","Mídia","camera foto fotografia imagem","<path d=\"M4 8.2A2.2 2.2 0 0 1 6.2 6h1.6l1.7-2.6h5L16.2 6h1.6A2.2 2.2 0 0 1 20 8.2v9.6a2.2 2.2 0 0 1-2.2 2.2H6.2A2.2 2.2 0 0 1 4 17.8Z\"/><circle cx=\"12\" cy=\"13\" r=\"3.6\"/>","s"],
    ["Imagem","Mídia","imagem foto galeria paisagem","<rect x=\"3.4\" y=\"4.6\" width=\"17.2\" height=\"14.8\" rx=\"2.6\"/><circle cx=\"8.8\" cy=\"9.8\" r=\"1.7\"/><path d=\"m5 17.8 4.6-4.4 3.2 3 3-2.8 3.4 3.2\"/>","s"],
    ["Vídeo","Mídia","video filmadora gravar camera","<rect x=\"3\" y=\"7\" width=\"12.4\" height=\"10\" rx=\"2.4\"/><path d=\"m15.4 11 5.2-3v8l-5.2-3\"/>","s"],
    ["Música","Mídia","musica nota som audio cancao","<path d=\"M9.4 18.2V6l10-2v11.4\"/><circle cx=\"6.6\" cy=\"18.2\" r=\"2.8\"/><circle cx=\"16.6\" cy=\"15.4\" r=\"2.8\"/>","s"],
    ["Fone de ouvido","Mídia","fone ouvido audio escutar headset","<path d=\"M4.6 15.4v-3a7.4 7.4 0 0 1 14.8 0v3\"/><rect x=\"3.4\" y=\"14.4\" width=\"4.2\" height=\"6.2\" rx=\"1.8\"/><rect x=\"16.4\" y=\"14.4\" width=\"4.2\" height=\"6.2\" rx=\"1.8\"/>","s"],
    ["Microfone","Mídia","microfone audio gravar voz podcast","<rect x=\"9.4\" y=\"3\" width=\"5.2\" height=\"11\" rx=\"2.6\"/><path d=\"M6 11.4a6 6 0 0 0 12 0M12 17.4V21M8.6 21h6.8\"/>","s"],
    ["Volume","Mídia","volume som alto falante audio","<path d=\"M4 9.8v4.4h3.4L12.6 19V5L7.4 9.8Z\"/><path d=\"M15.8 9.4a3.8 3.8 0 0 1 0 5.2M18.4 6.8a7.4 7.4 0 0 1 0 10.4\"/>","s"],
    ["Compartilhar","Mídia","compartilhar enviar share redes","<circle cx=\"6\" cy=\"12\" r=\"2.8\"/><circle cx=\"17.6\" cy=\"5.6\" r=\"2.8\"/><circle cx=\"17.6\" cy=\"18.4\" r=\"2.8\"/><path d=\"m8.5 10.7 6.5-3.8M8.5 13.3l6.5 3.8\"/>","s"],

    /* ---- Ações ---- */
    ["Baixar","Ações","baixar download salvar arquivo","<path d=\"M12 4v10.4M7.4 10.6 12 15.2l4.6-4.6M4.6 19.6h14.8\"/>","s"],
    ["Enviar arquivo","Ações","enviar upload subir arquivo","<path d=\"M12 15.4V5M7.4 9.4 12 4.8l4.6 4.6M4.6 19.6h14.8\"/>","s"],
    ["Editar","Ações","editar lapis escrever alterar","<path d=\"M16.8 4.2a2.1 2.1 0 0 1 3 3L8.4 18.6 4 20l1.4-4.4Z\"/><path d=\"m14.6 6.4 3 3\"/>","s"],
    ["Excluir","Ações","excluir lixeira apagar deletar lixo","<path d=\"M4.4 6.4h15.2M9.4 6.4V4.2a1.2 1.2 0 0 1 1.2-1.2h2.8a1.2 1.2 0 0 1 1.2 1.2v2.2M6.2 6.4l.9 13a2 2 0 0 0 2 1.8h5.8a2 2 0 0 0 2-1.8l.9-13M10 10.6v6M14 10.6v6\"/>","s"],
    ["Copiar","Ações","copiar duplicar clipboard colar","<rect x=\"9\" y=\"9\" width=\"11\" height=\"11\" rx=\"2.2\"/><path d=\"M5.4 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v.4\"/>","s"],
    ["Ver senha","Ações","olho ver mostrar senha visivel","<path d=\"M2.8 12S6 5.8 12 5.8 21.2 12 21.2 12 18 18.2 12 18.2 2.8 12 2.8 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","s"],
    ["Ocultar senha","Ações","olho fechado ocultar esconder senha","<path d=\"m4 4 16 16\"/><path d=\"M9.9 6.2A9.4 9.4 0 0 1 12 6c6 0 9.2 6 9.2 6a17.6 17.6 0 0 1-3.2 3.7M6 8.4A16.8 16.8 0 0 0 2.8 12S6 18 12 18c1.2 0 2.3-.2 3.3-.6\"/>","s"],
    ["Cadeado","Ações","cadeado seguranca senha trancado privado","<rect x=\"5\" y=\"10.6\" width=\"14\" height=\"9.6\" rx=\"2.2\"/><path d=\"M8.2 10.6V7.8a3.8 3.8 0 0 1 7.6 0v2.8\"/><circle cx=\"12\" cy=\"15.4\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/>","m"],
    ["Enviar mensagem","Ações","enviar mensagem aviao papel send","<path d=\"M21 3.6 10.6 14M21 3.6l-6.8 16.6-3.6-6.2L4.4 10.4Z\"/>","s"],
    ["Imprimir","Ações","imprimir impressora print papel","<path d=\"M7 8.2V3.8h10v4.4\"/><rect x=\"4\" y=\"8.2\" width=\"16\" height=\"7.6\" rx=\"2\"/><path d=\"M7 13.4h10v6.8H7z\"/>","s"],
    ["Link","Ações","link url conectar corrente copiar link","<path d=\"M10.4 13.6a4.4 4.4 0 0 0 6.2 0l3-3a4.4 4.4 0 1 0-6.2-6.2l-1.6 1.6\"/><path d=\"M13.6 10.4a4.4 4.4 0 0 0-6.2 0l-3 3a4.4 4.4 0 1 0 6.2 6.2l1.6-1.6\"/>","s"],
    ["Código","Ações","codigo programacao html dev desenvolvedor","<path d=\"m8.4 8-4.2 4 4.2 4M15.6 8l4.2 4-4.2 4M13.6 4.6l-3.2 14.8\"/>","s"],
    ["Documento","Ações","documento arquivo texto pagina folha","<path d=\"M6.4 3.4h7.4l4 4v12a1.6 1.6 0 0 1-1.6 1.6H6.4A1.6 1.6 0 0 1 4.8 19.4v-14.4A1.6 1.6 0 0 1 6.4 3.4Z\"/><path d=\"M13.6 3.4v4.2h4.2M8.2 12.4h7.6M8.2 16h5.4\"/>","s"],
    ["Salvar","Ações","salvar disquete guardar gravar","<path d=\"M5.4 3.6h11l4 4v11.6a1.6 1.6 0 0 1-1.6 1.6H5.4a1.6 1.6 0 0 1-1.6-1.6V5.2a1.6 1.6 0 0 1 1.6-1.6Z\"/><path d=\"M7.4 3.6v5h8.2v-5M7.4 20.8v-6.4h9.2v6.4\"/>","s"],

    /* ---- Diversos ---- */
    ["Sol","Diversos","sol dia claro brilho tema claro","<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.2 5.2l1.9 1.9M16.9 16.9l1.9 1.9M18.8 5.2l-1.9 1.9M7.1 16.9l-1.9 1.9\"/>","s"],
    ["Lua","Diversos","lua noite escuro tema dark mode","<path d=\"M20.2 14.6A8.6 8.6 0 1 1 9.4 3.8a7 7 0 1 0 10.8 10.8Z\"/>","s"],
    ["Raio","Diversos","raio energia rapido eletrico","<path d=\"M13.2 2.8 4.8 13.6h5.4L9 21.2l8.6-10.8h-5.4Z\"/>","s"],
    ["Escudo","Diversos","escudo seguranca protecao confiavel","<path d=\"M12 3.2 5 5.8v5.4c0 4.6 3 7.8 7 9.4 4-1.6 7-4.8 7-9.4V5.8Z\"/><path d=\"m9 11.6 2.2 2.2 4-4.2\"/>","s"],
    ["Folha","Diversos","folha natureza ecologico sustentavel planta","<path d=\"M5.4 19.4C5.4 11 10.8 5 20 4.2c-.6 9.4-6.2 15-14.6 15.2Z\"/><path d=\"M5.4 19.4C7.6 14.8 11 11 15.6 8.4\"/>","s"],
    ["Fogo","Diversos","fogo chama quente destaque trending","<path d=\"M12.4 3.2c.6 3.4-1 5-2.4 6.6C8.7 11.3 7.6 12.6 7.6 14.6a4.6 4.6 0 0 0 9.2 0c0-1.4-.6-2.6-1.4-3.8-.3 1-.9 1.7-1.8 2.2.4-3.6-.2-7.2-1.2-9.8ZM12 21.4a7.4 7.4 0 0 1-7.4-7.4c0-2.8 1.5-4.9 3-6.8C9.2 5 11 3.4 11.4.8c3.4 2.4 8 6.8 8 13.2a7.4 7.4 0 0 1-7.4 7.4Z\"/>","s"],
    ["Bússola","Diversos","bussola direcao explorar descobrir mapa","<circle cx=\"12\" cy=\"12\" r=\"8.8\"/><path d=\"m15.6 8.4-2 5.2-5.2 2 2-5.2Z\"/>","s"],
    ["Trofeu","Diversos","trofeu premio conquista vencedor campeao","<path d=\"M7.4 4h9.2v5.4a4.6 4.6 0 0 1-9.2 0Z\"/><path d=\"M7.4 5.6H4.8a2.8 2.8 0 0 0 2.9 4.2M16.6 5.6h2.6a2.8 2.8 0 0 1-2.9 4.2M12 14v3.4M8.4 20.6h7.2M10 17.4h4l.6 3.2H9.4Z\"/>","s"],
    ["Ferramenta","Diversos","ferramenta chave manutencao suporte tecnico","<path d=\"M14.8 6.4a4.4 4.4 0 0 1 5.8-4.2l-3 3 1 2.6 2.6 1a4.4 4.4 0 0 1-5.9 4L6 22.2a2 2 0 0 1-2.8-2.8l9.4-9.3a4.4 4.4 0 0 1 2.2-3.7Z\"/>","s"],
    ["Café","Diversos","cafe xicara bebida cafeteria","<path d=\"M4.4 9.6h12.4v5.2a5.4 5.4 0 0 1-5.4 5.4H9.8a5.4 5.4 0 0 1-5.4-5.4Z\"/><path d=\"M16.8 10.8h1.6a3 3 0 0 1 0 6h-1.8M7.6 3.4c0 1.4-1.2 1.8-1.2 3.2M11.8 3.4c0 1.4-1.2 1.8-1.2 3.2\"/>","s"]
  ];

  var CATS = ["Todos"];
  ICONS.forEach(function(i){ if(CATS.indexOf(i[1])<0) CATS.push(i[1]); });

  var state = {
    cat:"Todos", query:"", size:40, stroke:2, color:"#6d28d9",
    useCurrent:false, detail:null, detailSize:24
  };
  var recent = [];

  var $ = function(id){ return document.getElementById(id); };
  var grid=$("grid"), empty=$("empty"), resultLine=$("resultLine"), toast=$("toast");
  var toastTimer=null;

  function norm(s){ return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""); }

  /* monta o SVG. opts: size, color (valor p/ código), stroke, forCode */
  function buildSVG(icon, size, colorValue, strokeW){
    var inner = icon[3].split("currentColor").join(colorValue);
    var attrs;
    if(icon[4]==="f"){
      attrs = 'fill="'+colorValue+'"';
    }else{
      attrs = 'fill="none" stroke="'+colorValue+'" stroke-width="'+strokeW+'" stroke-linecap="round" stroke-linejoin="round"';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" '+attrs+'>'+inner+'</svg>';
  }
  function codeColor(){ return state.useCurrent ? "currentColor" : state.color; }
  function prettySVG(icon, size){
    var inner = icon[3].split("currentColor").join(codeColor());
    var lines = inner.replace(/></g,">\n  <");
    var attrs = icon[4]==="f"
      ? 'fill="'+codeColor()+'"'
      : 'fill="none" stroke="'+codeColor()+'" stroke-width="'+state.stroke+'" stroke-linecap="round" stroke-linejoin="round"';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" '+attrs+'>\n  '+lines+'\n</svg>';
  }
  function cssSnippet(icon, size){
    var raw = buildSVG(icon, size, codeColor(), state.stroke);
    var enc = raw.replace(/#/g,"%23").replace(/"/g,"'");
    return ".icone-"+slug(icon[0])+" {\n  width: "+size+"px;\n  height: "+size+"px;\n  background: url(\"data:image/svg+xml,"+enc+"\") center/contain no-repeat;\n}";
  }
  function slug(s){ return norm(s).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""); }

  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove("show"); }, 2200);
  }
  function copyText(text, msg){
    function done(){ showToast(msg || "Copiado! É só colar no seu site."); }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done, function(){ fallback(); });
    }else{ fallback(); }
    function fallback(){
      var ta=document.createElement("textarea");
      ta.value=text; ta.style.position="fixed"; ta.style.opacity="0";
      document.body.appendChild(ta); ta.select();
      try{ document.execCommand("copy"); done(); }
      catch(e){ showToast("Não consegui copiar automaticamente — selecione o código e copie."); }
      document.body.removeChild(ta);
    }
  }
  function addRecent(icon){
    recent = recent.filter(function(r){ return r[0]!==icon[0]; });
    recent.unshift(icon);
    if(recent.length>10) recent.pop();
    renderRecent();
  }
  function renderRecent(){
    var box=$("recent"), list=$("recentList");
    if(!recent.length){ box.classList.remove("show"); return; }
    box.classList.add("show");
    list.innerHTML = recent.map(function(icon,idx){
      return '<button type="button" class="recent-item" data-recent="'+idx+'" title="Copiar de novo">'
        + buildSVG(icon,19,state.color,state.stroke) + icon[0] + '</button>';
    }).join("");
  }

  /* ---------- filtros ---------- */
  function renderChips(){
    $("chips").innerHTML = CATS.map(function(c){
      var n = c==="Todos" ? ICONS.length : ICONS.filter(function(i){return i[1]===c;}).length;
      return '<button type="button" class="chip'+(state.cat===c?" active":"")+'" data-cat="'+c+'">'+c+'<span class="n">'+n+'</span></button>';
    }).join("");
  }
  function filtered(){
    var q = norm(state.query.trim());
    return ICONS.filter(function(icon){
      if(state.cat!=="Todos" && icon[1]!==state.cat) return false;
      if(!q) return true;
      return norm(icon[0]+" "+icon[1]+" "+icon[2]).indexOf(q)>=0;
    });
  }
  function renderGrid(){
    var list = filtered();
    resultLine.innerHTML = "Mostrando <b>"+list.length+"</b> de <b>"+ICONS.length+"</b> ícones"
      + (state.cat!=="Todos" ? " em <b>"+state.cat+"</b>" : "")
      + (state.query.trim() ? " para “<b>"+state.query.trim()+"</b>”" : "") + ".";
    empty.hidden = list.length>0;
    grid.innerHTML = list.map(function(icon){
      var idx = ICONS.indexOf(icon);
      return '<article class="card">'
        + '<button type="button" class="icon-box" data-open="'+idx+'" aria-label="Ver código do ícone '+icon[0]+'" style="color:'+state.color+'">'
        + buildSVG(icon, state.size, state.color, state.stroke)
        + '</button>'
        + '<h3>'+icon[0]+'</h3><p class="cat">'+icon[1]+'</p>'
        + '<div class="card-actions">'
        + '<button type="button" class="copy" data-copy="'+idx+'">Copiar SVG</button>'
        + '<button type="button" data-open="'+idx+'">Ver código</button>'
        + '</div></article>';
    }).join("");
  }
  function refresh(){ renderChips(); renderGrid(); renderRecent(); if(state.detail) renderDetail(); }

  /* ---------- detalhe ---------- */
  function openDetail(icon){
    state.detail = icon;
    $("overlay").classList.add("open");
    document.body.style.overflow = "hidden";
    renderDetail();
    $("closeBtn").focus();
  }
  function closeDetail(){
    state.detail = null;
    $("overlay").classList.remove("open");
    document.body.style.overflow = "";
  }
  function renderDetail(){
    var icon = state.detail; if(!icon) return;
    $("detailName").textContent = icon[0];
    $("detailCat").textContent = "Categoria: "+icon[1]+" · tamanho no código: "+state.detailSize+"px";
    var prevSize = 72;
    $("prevLight").innerHTML = buildSVG(icon, prevSize, state.color, state.stroke);
    $("prevDark").innerHTML  = buildSVG(icon, prevSize, "#ffffff", state.stroke);
    $("prevBrand").innerHTML = buildSVG(icon, prevSize, "#ffffff", state.stroke);
    $("codeSvg").textContent = prettySVG(icon, state.detailSize);
    $("codeCss").textContent = cssSnippet(icon, state.detailSize);
    renderSwatches($("detailSwatches"));
  }

  /* ---------- cores ---------- */
  var PRESETS = ["#171a2b","#6d28d9","#2563eb","#0d9488","#16a34a","#dc2626","#ea580c","#db2777","#ffffff"];
  function renderSwatches(container){
    container.innerHTML = PRESETS.map(function(c){
      return '<button type="button" class="swatch'+(state.color===c?" active":"")+'" data-color="'+c+'" style="background:'+c+'" aria-label="Usar a cor '+c+'"></button>';
    }).join("");
  }
  function setColor(c){
    state.color = c;
    $("colorPick").value = c;
    renderSwatches($("swatches"));
    renderGrid(); renderRecent();
    if(state.detail) renderDetail();
  }

  /* ---------- eventos ---------- */
  $("search").addEventListener("input", function(e){ state.query=e.target.value; renderGrid(); });
  $("chips").addEventListener("click", function(e){
    var b=e.target.closest("[data-cat]"); if(!b) return;
    state.cat=b.getAttribute("data-cat"); renderChips(); renderGrid();
  });
  $("sizeRange").addEventListener("input", function(e){
    state.size=+e.target.value; $("sizeOut").textContent=state.size+"px"; renderGrid();
  });
  $("strokeSeg").addEventListener("click", function(e){
    var b=e.target.closest("[data-sw]"); if(!b) return;
    state.stroke=+b.getAttribute("data-sw");
    Array.prototype.forEach.call(this.children,function(x){ x.classList.toggle("active",x===b); });
    renderGrid(); renderRecent(); if(state.detail) renderDetail();
  });
  $("swatches").addEventListener("click", function(e){
    var b=e.target.closest("[data-color]"); if(b) setColor(b.getAttribute("data-color"));
  });
  $("detailSwatches").addEventListener("click", function(e){
    var b=e.target.closest("[data-color]"); if(b) setColor(b.getAttribute("data-color"));
  });
  $("colorPick").addEventListener("input", function(e){ setColor(e.target.value); });
  $("currentColorToggle").addEventListener("change", function(e){
    state.useCurrent=e.target.checked;
    if(state.detail) renderDetail();
    showToast(state.useCurrent
      ? "Código com currentColor: o ícone herda a cor do CSS."
      : "Código com a cor escolhida fixa no SVG.");
  });

  grid.addEventListener("click", function(e){
    var copy=e.target.closest("[data-copy]");
    var open=e.target.closest("[data-open]");
    if(copy){
      var icon=ICONS[+copy.getAttribute("data-copy")];
      copyText(prettySVG(icon, state.size), "SVG de “"+icon[0]+"” copiado ("+state.size+"px).");
      addRecent(icon);
    }else if(open){
      openDetail(ICONS[+open.getAttribute("data-open")]);
    }
  });
  $("recentList").addEventListener("click", function(e){
    var b=e.target.closest("[data-recent]"); if(!b) return;
    var icon=recent[+b.getAttribute("data-recent")];
    copyText(prettySVG(icon, state.size), "SVG de “"+icon[0]+"” copiado de novo.");
  });

  $("closeBtn").addEventListener("click", closeDetail);
  $("overlay").addEventListener("click", function(e){ if(e.target===this) closeDetail(); });
  document.addEventListener("keydown", function(e){ if(e.key==="Escape" && state.detail) closeDetail(); });

  $("detailSize").addEventListener("input", function(e){
    state.detailSize=+e.target.value;
    $("detailSizeOut").textContent=state.detailSize+"px";
    renderDetail();
  });
  $("copySvgBtn").addEventListener("click", function(){
    if(!state.detail) return;
    copyText(prettySVG(state.detail, state.detailSize), "Código SVG de “"+state.detail[0]+"” copiado.");
    addRecent(state.detail);
  });
  $("copyCssBtn").addEventListener("click", function(){
    if(!state.detail) return;
    copyText(cssSnippet(state.detail, state.detailSize), "CSS de fundo de “"+state.detail[0]+"” copiado.");
    addRecent(state.detail);
  });
  $("copyHtmlBtn").addEventListener("click", function(){
    if(!state.detail) return;
    var icon=state.detail;
    var html='<button class="botao-icone" aria-label="'+icon[0]+'">\n  '
      + prettySVG(icon, state.detailSize).replace(/\n/g,"\n  ")
      + '\n</button>';
    copyText(html, "Botão com o ícone “"+icon[0]+"” copiado.");
    addRecent(icon);
  });
  $("downloadBtn").addEventListener("click", function(){
    if(!state.detail) return;
    var blob=new Blob([prettySVG(state.detail, state.detailSize)],{type:"image/svg+xml"});
    var url=URL.createObjectURL(blob);
    var a=document.createElement("a");
    a.href=url; a.download=slug(state.detail[0])+".svg";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function(){ URL.revokeObjectURL(url); }, 800);
    showToast("Arquivo "+slug(state.detail[0])+".svg baixado.");
    addRecent(state.detail);
  });

  /* ---------- tema ---------- */
  var themeBtn=$("themeBtn");
  function setTheme(dark){
    document.documentElement.setAttribute("data-theme", dark?"dark":"light");
    themeBtn.textContent = dark ? "☀️ Fundo claro" : "🌙 Fundo escuro";
  }
  setTheme(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  themeBtn.addEventListener("click", function(){
    setTheme(document.documentElement.getAttribute("data-theme")!=="dark");
  });

  /* ---------- início ---------- */
  $("statTotal").textContent = ICONS.length;
  $("statCats").textContent = CATS.length-1;
  renderSwatches($("swatches"));
  refresh();
})();
