// Briefing Charles Santos — Google Apps Script
// Passo a passo (conta Google do Charles):
// 1. Criar planilha no Google Sheets chamada "Briefings — Charles Santos".
// 2. Extensões > Apps Script, apagar o conteúdo e colar este arquivo inteiro.
// 3. Implantar > Nova implantação > Tipo: App da Web.
//    Executar como: Eu. Quem pode acessar: Qualquer pessoa.
// 4. Autorizar o acesso quando o Google pedir.
// 5. Copiar a URL que termina em /exec e colar em BRIEFING_ENDPOINT
//    dentro de briefing.html. Publicar o site de novo.
// Cada envio vira uma linha na aba "Briefings" e dispara e-mail de aviso.

const EMAIL_AVISO = 'charlessantosdesign@gmail.com';
const CAMPOS = ['nome','email','nome_marca','descricao','significado','motivos',
  'tempo','concorrentes','publico','locais','descoberta','descricao_marca',
  'prazo','materiais','materiais_outro','cores','extra'];

function doPost(e) {
  try {
    const dados = JSON.parse(e.postData.contents);
    if (!dados.nome || !dados.email) throw new Error('campos obrigatorios');
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let aba = ss.getSheetByName('Briefings');
    if (!aba) {
      aba = ss.insertSheet('Briefings');
      aba.appendRow(['Data'].concat(CAMPOS));
    }
    aba.appendRow([new Date()].concat(CAMPOS.map(c => dados[c] || '')));
    MailApp.sendEmail(EMAIL_AVISO,
      'Novo briefing — ' + (dados.nome_marca || dados.nome),
      CAMPOS.map(c => c + ': ' + (dados[c] || '')).join('\n\n'));
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, erro: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
