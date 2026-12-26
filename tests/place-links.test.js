const test = require('node:test');
const assert = require('node:assert/strict');
const { parsePlaceLink } = require('../place-links.js');

test('reads place, category and exact marker from a full Google Maps link', () => {
  const place = parsePlaceLink('https://www.google.com/maps/place/Sushi+Restaurant,+Tokyo/@35.1,139.1,14z/data=!4m6!3m5!8m2!3d35.678!4d139.765');
  assert.equal(place.name, 'Sushi Restaurant');
  assert.equal(place.city, 'Tokyo');
  assert.equal(place.category, 'Essen');
  assert.equal(place.lat, 35.678);
  assert.equal(place.lon, 139.765);
});

test('reads a search link, including international characters', () => {
  const place = parsePlaceLink('https://www.google.co.jp/maps/search/?api=1&query=%E3%82%A2%E3%83%8B%E3%83%A1%20%E5%BA%97%2C%20Tokyo');
  assert.equal(place.name, 'アニメ 店');
  assert.equal(place.city, 'Tokyo');
  assert.equal(place.category, 'Anime');
});

test('does not mistake map viewport for place coordinates', () => {
  const place = parsePlaceLink('https://www.google.com/maps/place/Somewhere/@35.1,139.1,14z');
  assert.equal(place.name, 'Somewhere');
  assert.equal(place.category, 'Sonstiges');
  assert.equal(place.lat, undefined);
});

test('handles coordinates in search links without inventing a name', () => {
  const place = parsePlaceLink('https://maps.google.com/?q=35.1%2C139.1');
  assert.equal(place.name, '');
  assert.equal(place.lat, 35.1);
  assert.equal(place.lon, 139.1);
});

test('keeps short or unrelated links without inventing their details', () => {
  for (const url of ['https://maps.app.goo.gl/example', 'https://goo.gl/maps/example', 'https://example.com/place']) {
    const place = parsePlaceLink(url);
    assert.equal(place.url, url);
    assert.equal(place.name, '');
    assert.equal(place.category, 'Sonstiges');
    assert.ok(place.notice);
  }
});

test('rejects invalid URLs and non-web protocols', () => {
  assert.ok(parsePlaceLink('not a url').error);
  assert.ok(parsePlaceLink('javascript:alert(1)').error);
  assert.ok(parsePlaceLink('file:///etc/passwd').error);
});

test('ignores invalid coordinates', () => {
  const place = parsePlaceLink('https://www.google.com/maps/search/?api=1&query=91%2C181');
  assert.equal(place.lat, undefined);
  assert.equal(place.lon, undefined);
});
