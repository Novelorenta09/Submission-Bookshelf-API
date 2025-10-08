const { addBookHandler, getAllBooksHandler, getDetailBookByIdHandler, deleteBookByIdHandler, editBookByIdHandler } = require('./handler');

const routes = [
    {
      method: 'POST',
      path: '/books',
      handler: addBookHandler,
    },
    {
      method: 'GET',
      path: '/books',
      handler: getAllBooksHandler,
    },
    {
      method: 'GET',
      path: '/books/{bookId}',
      handler: getDetailBookByIdHandler,
    },
    {
      method: 'DELETE',
      path: '/books/{bookId}',
      handler: deleteBookByIdHandler,
    },
    {
      method: 'PUT',
      path: '/books/{bookId}',
      handler: editBookByIdHandler,
    },
];
    
module.exports = routes;