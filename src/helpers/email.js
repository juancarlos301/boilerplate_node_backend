const nodemailer = require('nodemailer')

const sendEmail = (data) => {
  const { toEmail, typeNotifica, host, port, user, pass } = data

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: true,
    auth: {
      user,
      pass
    }
    // tls: {
    //   rejectUnauthorized: false
    // }
  })
  const dataPerType = getSpecificPerType(data)
  const mailOptions = {
    from: user,
    to: toEmail,
    subject: dataPerType.subject,
    text: dataPerType.text,
    html: dataPerType.html,
    attachments: dataPerType.attachments
  }

  transporter.sendMail(mailOptions, async function (error, info) {
    if (error) {
      return console.log(error)
    }
    console.log('Correo enviado: ' + toEmail + '- ' + typeNotifica)
  })
}
//  attachments: [
//       {
//         filename: 'face_' + tipdoc + '901105879_' + req.body.cabecera.prefijo.toLowerCase() + '_' + req.body.cabecera.consecutivo.toString().padStart(9, '0') + '.zip',
//         path: path.join(__dirname, 'assets/dian/adjuntos', 'face_' + tipdoc + '901105879_' + req.body.cabecera.prefijo.toLowerCase() + '_' + req.body.cabecera.consecutivo.toString().padStart(9, '0') + '.zip')
//       }
//     ]

const typeNotificaOption = {
  stock: 'Stock de producto.',
  vence: 'Vencimiento de producto.'
}

const getSpecificPerType = (data) => {
  const { toEmail, type, name, typeNotifica, specificInformation } = data
  if (type === 'notification') {
    return {
      subject: `Email de Notificación SOLINTESIS - ${typeNotificaOption[typeNotifica] || 'General'}`,
      text: `Sr(a) ${name || toEmail} Este es un email de notificación sobre ${typeNotifica}${specificInformation ? '. ' : ''}${specificInformation || ''}; Cordialmente SOLINTESIS.`,
      html: `Sr(a) ${name || toEmail} <br><br>Este es un email de notificación sobre ${typeNotifica}${specificInformation ? '. ' : ''}${specificInformation || ''}.<br><br>Cordialmente<br>SOLINTESIS.`,
      attachments: []
    }
  } else if (type === 'restore') {
    return {
      subject: 'Email de Restablecimiento de Clave SOLINTESIS',
      text: `Sr(a) ${name || toEmail} Este es un email de restablecimiento de clave.`,
      html: `<p>Este es un email de restablecimiento de clave, utilice el siguiente enlace para restablecer su clave: <a href="${specificInformation}">${specificInformation}</a></p>`,
      attachments: []
    }
  } else if (type === 'docelectro') {
    const { tipdoc, nitClient, nameClient, dv, prefijo, consecutivo, fechadoc, total, razonSocial } = specificInformation
    return {
      subject: `${nitClient}-${dv};${nameClient};${prefijo}${consecutivo};01;${nameClient}`,
      text: `Sr(a) ${razonSocial}\n\nAdjunto DTE\nFolio Nro.: ${prefijo}-${consecutivo}\nFecha: ${fechadoc}\nMonto: ${total}\n\nCordialmente\n${nameClient}`,
      html: `Sr(a) ${razonSocial}<br><br>Adjunto DTE<br>Folio Nro.: ${prefijo}-${consecutivo}<br>Fecha: ${fechadoc}<br>Monto: ${total}<br><br>Cordialmente<br>${nameClient}<br>`,
      attachments: [
        {
          filename: `face_${tipdoc}${nitClient}_${prefijo.toLowerCase()}_${consecutivo.toString().padStart(9, '0')}.zip`,
          path: require('path').join(__dirname, 'assets/dian/adjuntos', `face_${tipdoc}${nitClient}_${prefijo.toLowerCase()}_${consecutivo.toString().padStart(9, '0')}.zip`)
        }
      ]
    }
  }

  return {
    subject: 'Email genérico SOLINTESIS',
    text: `Sr(a) ${name || toEmail} Este es un email genérico.`,
    html: '<p>Este es un email genérico.</p>',
    attachments: []
  }
}

module.exports = { sendEmail }
