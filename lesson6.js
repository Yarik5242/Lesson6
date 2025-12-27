const http = require('http'); //добавление http крч
const PORT = 3000; //создали порт, всегда делаем в начале кода!


// crtl c ОСТАНОВИТЬ СЕРВЕР
// const server = http.createServer((request, response) => {     // запрос, ответ
//   console.log("Кто-то зашел на сервер");
//   console.log(request.method);

//   // формируем ответ
//   response.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' }); // response типа отдать, ответ и тд

//   // пишем тело ответа
//   response.write('ПРивет Node.js');

//   // заканчиваем ответ и отдаем клиенту 
//   response.end()ж
// });            


// !!!!!!!!!!!!!!!!!!!1
//  ГЛАВНАЯ СТРАНИЦА, ТОЕСТЬ ДОМЕН http://localhost:3000/тут уже сам сервер и его название

// /about
const server  = http.createServer(async(request, response) => {
  response.setHeader('Content-Type', 'text/plain; charset=utf-8');
                      // заголовок,   значение передачи( типа текст и тд)  и чарсет для языка русского
 

  if (request.url === '/') {
    //главная стр нашего сайта
    response.statusCode = 200;
    response.write('Главная страница сайта');
    response.end();

  } else if (request.url === '/about'){
    // страница о нас
    response.statusCode = 200;
    response.write('Стартовая стр нашего файлообменника');
    response.end();
  } else if (request.url === '/stats') {
     const data = await fetch('https://gusic.xyz/stats');
     const jsonData = await data.json();

    response.setHeader('Content-Type', 'application/json; charset=utf-8');
    //может отдельно для одного ответа написать какой тип данных отправляем
     response.statusCode = 200;
    //  console.log(await data.json())
    // console.log(data.server)
    // response.write('Запросы выполнен, кол-во серверов:' + jsonData.servers )
    response.write(JSON.stringify(jsonData)) // сделали строку
    response.end()
  } else {
    response.statusCode = 404;
    response.write('Такой стр нету!');
    response.end();
  }


});

server.listen(PORT);

console.log('Сервер успешно запущен');

