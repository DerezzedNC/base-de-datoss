#!/usr/bin/env node

// Script de inicio para Render
const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Iniciando aplicación Zapatería...');

// Verificar que estamos en el directorio correcto
const serverPath = path.join(__dirname, 'backend', 'server.js');

// Iniciar el servidor
const server = spawn('node', [serverPath], {
  stdio: 'inherit',
  env: process.env
});

server.on('error', (error) => {
  console.error('❌ Error iniciando el servidor:', error);
  process.exit(1);
});

server.on('exit', (code) => {
  console.log(`📊 Servidor terminado con código: ${code}`);
  process.exit(code);
});

// Manejar señales de terminación
process.on('SIGTERM', () => {
  console.log('🛑 Recibida señal SIGTERM, cerrando servidor...');
  server.kill('SIGTERM');
});

process.on('SIGINT', () => {
  console.log('🛑 Recibida señal SIGINT, cerrando servidor...');
  server.kill('SIGINT');
}); 