import { test, expect } from '@playwright/test';

test( "Get a user returns a 200 status code", async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users/1');
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.name).toBe('Leanne Graham');      

});

test('post creates a new post', async ({ request }) => {
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data:{ title: 'My test post', body: 'Hello', userId: 1 },
    });
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.title).toBe('My test post');
});

test('put updates a post', async ({ request }) => {
  const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
    data:{ id: 1, title: 'My updated post', body: 'Hello', userId: 1 },
  });
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.title).toBe('My updated post');
});
test ('patch updates a field ', async ({ request }) => {
  const response = await request.patch('https://jsonplaceholder.typicode.com/posts/1', {
    data:{ title: 'My patched post' },
    });
    expect(response.status()).toBe(200);  
    const body = await response.json();
    expect(body.title).toBe('My patched post');
});  

  test('delete removes a post', async ({ request }) => {
  const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');
  expect(response.status()).toBe(200);
  const body = await response.json();
  
});

