FROM php:8.2-apache

# 1. Installer les dépendances system o les extensions PHP khasine b Laravel
RUN apt-get update && apt-get install -y \
    libpng-dev \
    libjpeg-dev \
    libfreetype6-dev \
    zip \
    unzip \
    git \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install pdo_mysql gd

# 2. Activer l-module Rewrite dyal Apache (Darori 3la hssab les routes dyal Laravel)
RUN a2enmod rewrite

# 3. Changer l-DocumentRoot dyal Apache bach y-pointer direct 3la dossier "public"
ENV APACHE_DOCUMENT_ROOT /var/www/html/public
RUN sed -ri -e 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/sites-available/*.conf
RUN sed -ri -e 's!/var/www/!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/apache2.conf /etc/apache2/conf-available/*.conf

# 4. Configurer l-port 3la 3chab Render
RUN sed -i 's/Listen 80/Listen ${PORT}/g' /etc/apache2/ports.conf
RUN sed -i 's/<VirtualHost \*:80>/<VirtualHost \*:${PORT}>/g' /etc/apache2/sites-available/000-default.conf

# 5. Installer Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# 6. Copier l-projet dyalk l-dossier dyal Apache
WORKDIR /var/www/html
COPY . .

# 7. Installer les packages dyal l-projet bla les outils de dev
RUN composer install --no-dev --optimize-autoloader --no-interaction

# 8. Donner les permissions l-Apache bach y9ra o yktb f storage
RUN chown -R www-data:www-data /var/www/html/storage /var/www/html/bootstrap/cache

EXPOSE 80

CMD ["apache2-foreground"]