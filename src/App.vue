<template>
  <v-app>
    <!-- Navigation -->
    <v-app-bar app color="surface" elevation="4">
      <v-toolbar-title>
        <v-img src="@/assets/logo-light.png" max-width="180" contain />
      </v-toolbar-title>
      <v-spacer />
      <v-btn variant="text" href="#about">О проекте</v-btn>
      <v-btn variant="text" href="#features">Услуги</v-btn>
      <v-btn variant="text" href="#tokens">Токены</v-btn>
      <v-btn color="primary" class="ml-4" href="#cta">Стать инвестором</v-btn>
    </v-app-bar>

    <!-- Hero -->
    <v-parallax
      height="800"
      src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2232&q=80"
      data-aos="fade-down"
    >
      <v-overlay absolute opacity="0.6" color="background">
        <v-container class="fill-height">
          <v-row align="center" justify="center">
            <v-col cols="12" md="8" class="text-center">
              <h1 class="display-3 font-weight-thin mb-6 white--text">
                Digital Treasury
              </h1>
              <h2 class="headline mb-8 white--text">
                Необанк новой эпохи
              </h2>
              <p class="subtitle-1 mb-10 white--text">
                Инвестиции в технологические цифровые токены • Платежи в фиате • Брокер цифровых активов
              </p>
              <v-btn x-large color="primary" dark href="#cta">
                Узнать больше
              </v-btn>
            </v-col>
          </v-row>
        </v-container>
      </v-overlay>
    </v-parallax>

    <!-- Что такое необанк -->
    <v-container id="about" class="py-16" data-aos="fade-up">
      <v-row align="center">
        <v-col cols="12" md="6" data-aos="fade-right" data-aos-delay="200">
          <h2 class="display-1 mb-6">Что такое необанк?</h2>
          <p class="text-body-1">
            Необанк — поставщик финансовых услуг, работающий полностью онлайн без физических отделений. 
            Мы предлагаем низкие комиссии, максимальную гибкость и передовые технологии.
          </p>
          <p class="text-body-1">
            Digital Treasury сочетает классические банковские услуги с возможностями блокчейн-экономики.
          </p>
        </v-col>
        <v-col cols="12" md="6" data-aos="fade-left" data-aos-delay="400">
          <v-img
            src="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80"
            height="400"
            class="rounded-lg"
          />
        </v-col>
      </v-row>
    </v-container>

    <!-- Три ключевых направления -->
    <v-container id="features" class="py-16" fluid style="background: linear-gradient(135deg, #1A102F, #0F0A1A);" data-aos="fade-up">
      <h2 class="display-2 text-center mb-12 white--text">Три ключевых направления</h2>
      <v-row>
        <v-col v-for="(item, i) in features" :key="item.title" cols="12" md="4" :data-aos="'fade-up'" :data-aos-delay="200 + i * 200">
          <v-card class="pa-8 text-center" height="100%" dark color="surface" elevation="8">
            <v-icon size="80" color="primary" class="mb-6">{{ item.icon }}</v-icon>
            <h3 class="headline mb-4">{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </v-card>
        </v-col>
      </v-row>
    </v-container>

    <!-- Токены -->
    <v-container id="tokens" class="py-16" data-aos="fade-up">
      <h2 class="display-2 text-center mb-10">Технологические цифровые токены</h2>
      <p class="text-center subtitle-1 mb-12">
        Мы инвестируем в лидеров рынка: BTC, ETH, XRP, USDT, BNB, SOL, USDC, TRX, XAUT
      </p>
      <v-row justify="center">
        <v-col v-for="token in tokens" :key="token" cols="4" sm="3" md="2" data-aos="zoom-in" data-aos-delay="100">
          <v-card class="text-center py-6" elevation="4">
            <h3>{{ token }}</h3>
          </v-card>
        </v-col>
      </v-row>
    </v-container>

    <!-- Инвестиционный фонд -->
    <v-container class="py-16" style="background:#120A22;" data-aos="fade-up">
      <v-row align="center">
        <v-col cols="12" md="6" data-aos="fade-right" data-aos-delay="200">
          <v-img src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80" />
        </v-col>
        <v-col cols="12" md="6" data-aos="fade-left" data-aos-delay="400">
          <h2 class="display-1 mb-6">Инвестиционный фонд ТЦТ</h2>
          <p class="text-body-1">
            Публичное акционерное общество, портфель которого состоит из технологических цифровых токенов. 
            Подходит как для частных, так и для институциональных инвесторов.
          </p>
          <ul class="text-body-1">
            <li>Прозрачность и простота входа/выхода</li>
            <li>Регулируемый инструмент вместо прямого владения токенами</li>
            <li>Целевая доходность 20–25% годовых</li>
          </ul>
        </v-col>
      </v-row>
    </v-container>

    <!-- Платежное учреждение и брокер -->
    <v-container class="py-16" data-aos="fade-up">
      <v-row>
        <v-col cols="12" md="6" data-aos="fade-up" data-aos-delay="200">
          <h3 class="headline mb-4">Платежное учреждение (EMI)</h3>
          <p>
            Открытие счетов, SEPA/SWIFT-переводы, выпуск карт. 
            Убираем барьеры между фиатом и криптоактивом.
          </p>
        </v-col>
        <v-col cols="12" md="6" data-aos="fade-up" data-aos-delay="400">
          <h3 class="headline mb-4">Брокер цифровых токенов</h3>
          <p>
            Обмен фиата на токены и обратно прямо через наши платежные счета.
          </p>
        </v-col>
      </v-row>
    </v-container>

    <!-- CTA -->
    <v-container id="cta" class="py-16 text-center" style="background: linear-gradient(135deg, #7B61FF, #A78BFA);" data-aos="zoom-in">
      <h2 class="display-2 mb-8 white--text">Готовы стать частью будущего?</h2>
      <v-btn x-large dark color="white" class="mx-4">Стать инвестором</v-btn>
      <v-btn x-large outlined color="white" class="mx-4">Связаться с нами</v-btn>
    </v-container>

    <!-- Footer -->
    <v-footer color="surface" padless>
      <v-row justify="center" no-gutters class="py-8">
        <v-col cols="12" class="text-center white--text">
          © 2026 Digital Treasury. Все права защищены.
        </v-col>
      </v-row>
    </v-footer>
  </v-app>
</template>

<script>
export default {
  data: () => ({
    features: [
      { icon: 'mdi-trending-up', title: 'Инвестиционный фонд ТЦТ', text: 'Портфель из лидеров рынка цифровых активов с целевой доходностью 20–25% годовых.' },
      { icon: 'mdi-credit-card', title: 'Платежное учреждение (EMI)', text: 'Счета, переводы SEPA/SWIFT, карты — полный набор классических расчетов.' },
      { icon: 'mdi-swap-horizontal', title: 'Брокер цифровых токенов', text: 'Простой и регулируемый обмен фиата на токены и обратно.' }
    ],
    tokens: ['BTC', 'ETH', 'XRP', 'USDT', 'BNB', 'SOL', 'USDC', 'TRX', 'XAUT']
  })
}
</script>

<style scoped>
h1, h2, h3 { font-weight: 300; }
</style>