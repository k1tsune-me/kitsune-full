# k1tsune

Учебный веб-сервис первого концерта. Загрузи содержимое архива в корень репозитория GitHub. Импортируй репозиторий в Vercel как новый проект с Framework Preset Other. Семь страниц уже собраны.

Подключи к проекту Upstash Redis через Vercel Marketplace и проверь, что в Production заданы UPSTASH_REDIS_REST_URL и UPSTASH_REDIS_REST_TOKEN (также поддерживаются KV_REST_API_URL и KV_REST_API_TOKEN). После подключения сделай Redeploy. База нужна для оформления билетов, восстановления по личной ссылке, сохранения рисунков, листа ожидания и общих записей дневника. Оплата учебная.

Для локальной работы с Node 24 запусти node build/preview.cjs и открой http://127.0.0.1:8766/. При правках шаблонов пересобери HTML командой python build/build.py.
