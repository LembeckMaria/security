// DENTRO DE script.js

/**
 * Função para alternar a visualização entre as telas do SPA (Dashboard, Teste, Config, Alertas)
 */
function switchView(viewId) {
    // 1. Esconde todas as views (toda div que termina com "-view")
    document.querySelectorAll('[id$="-view"]').forEach(view => {
        view.classList.add('view-hidden');
        view.classList.remove('view-active');
    });

    // 2. Mostra a view solicitada
    const targetView = document.getElementById(viewId);
    if (targetView) {
        targetView.classList.remove('view-hidden');
        targetView.classList.add('view-active');
    }
}

/**
 * Simula a função de logout e redireciona para a tela de login (index.html).
 */
function logout() {
    console.log('Usuário deslogado. Redirecionando para a tela de login.');
    window.location.href = 'index.html'; 
}

// Inicializa no dashboard-view ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    // Garante que a primeira tela a aparecer seja o dashboard-view
    // Note: Esta função será chamada apenas se o usuário acessar diretamente o dashboard.html
    // A navegação principal virá do index.html (Login).
    const dashboardView = document.getElementById('dashboard-view');
    if (dashboardView && dashboardView.classList.contains('view-active')) {
        // Se estiver no dashboard, inicializa a navegação SPA
        switchView('dashboard-view');
    }
});