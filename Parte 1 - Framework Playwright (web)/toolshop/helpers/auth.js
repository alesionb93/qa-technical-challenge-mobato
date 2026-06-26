import fs from 'fs';
import path from 'path';

const USER_FILE = path.resolve('./fixtures/currentUser.json');

export function saveUser(user) {

  // Garante que a pasta exista
  fs.mkdirSync(path.dirname(USER_FILE), {
    recursive: true
  });

  fs.writeFileSync(
    USER_FILE,
    JSON.stringify(user, null, 2),
    'utf8'
  );

}

export function getUser() {

  if (!fs.existsSync(USER_FILE)) {
    throw new Error(
      'Nenhum usuário encontrado.'
    );
  }

  const user = JSON.parse(
    fs.readFileSync(USER_FILE, 'utf8')
  );

  if (!user.email || !user.password) {
    throw new Error(
      'Arquivo currentUser.json inválido.'
    );
  }

  return user;

}

export function hasUser() {
  return fs.existsSync(USER_FILE);
}

export function deleteUser() {

  if (fs.existsSync(USER_FILE)) {
    fs.unlinkSync(USER_FILE);
  }

}