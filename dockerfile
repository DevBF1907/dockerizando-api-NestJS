# ============================================
# STAGE 1: BUILD - Construir a aplicação
# ============================================
FROM node:18-alpine AS builder

# Definir diretório de trabalho
WORKDIR /app

# Copiar arquivos de dependências primeiro (para cache de layers)
COPY package*.json ./

# Instalar todas as dependências (dev + prod)
RUN npm ci

# Copiar código fonte
COPY . .

# Construir a aplicação para produção
RUN npm run build

# ============================================
# STAGE 2: PRODUCTION - Imagem final otimizada
# ============================================
FROM node:18-alpine AS production

# Criar usuário não-root para segurança
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nestjs -u 1001

# Definir diretório de trabalho
WORKDIR /app

# Copiar package.json e package-lock.json
COPY package*.json ./

# Instalar apenas dependências de produção
RUN npm ci --only=production && npm cache clean --force

# Copiar código construído do stage anterior
COPY --from=builder /app/dist ./dist

# Copiar schema do Prisma
COPY --from=builder /app/prisma ./prisma

# Gerar cliente Prisma
RUN npx prisma generate

# Mudar para usuário não-root
USER nestjs

# Expor porta
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/health || exit 1

# Comando para executar
CMD ["node", "dist/main.js"]