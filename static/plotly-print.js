// Script para garantir renderização de gráficos Plotly na impressão

(function() {
  'use strict';
  
  // Função para garantir que gráficos Plotly sejam visíveis na impressão
  function ensurePlotlyVisible() {
    document.querySelectorAll('.plotly-graph-div').forEach(function(div) {
      // Garantir que o elemento seja visível
      div.style.display = 'block';
      div.style.visibility = 'visible';
      
      // Se o gráfico já foi renderizado (tem SVG ou Canvas), garantir visibilidade
      const svg = div.querySelector('svg');
      const canvas = div.querySelector('canvas');
      
      if (svg) {
        svg.style.display = 'block';
        svg.style.visibility = 'visible';
      }
      
      if (canvas) {
        canvas.style.display = 'block';
        canvas.style.visibility = 'visible';
      }
    });
  }
  
  // Converter gráficos Plotly para imagens estáticas antes da impressão
  window.addEventListener('beforeprint', function() {
    ensurePlotlyVisible();
    
    // Aguardar um pouco para garantir renderização
    setTimeout(function() {
      ensurePlotlyVisible();
      
      // Tentar forçar redesenho dos gráficos Plotly
      if (window.Plotly) {
        document.querySelectorAll('.plotly-graph-div').forEach(function(div) {
          const id = div.id;
          if (id && window.Plotly) {
            try {
              // Forçar redesenho do gráfico
              Plotly.redraw(div);
            } catch (e) {
              // Ignorar erros de redesenho
              console.log('Erro ao redesenhar gráfico:', e);
            }
          }
        });
      }
    }, 100);
  });
  
  // Alternativa: usar evento de impressão do Chrome via Media Query
  if (window.matchMedia) {
    const mediaQueryList = window.matchMedia('print');
    
    // Para navegadores modernos
    if (mediaQueryList.addEventListener) {
      mediaQueryList.addEventListener('change', function(mql) {
        if (mql.matches) {
          // Quando entrar no modo de impressão
          setTimeout(function() {
            ensurePlotlyVisible();
          }, 100);
        }
      });
    } else if (mediaQueryList.addListener) {
      // Para navegadores mais antigos
      mediaQueryList.addListener(function(mql) {
        if (mql.matches) {
          setTimeout(function() {
            ensurePlotlyVisible();
          }, 100);
        }
      });
    }
  }
  
  // Aguardar carregamento completo antes de permitir impressão
  window.addEventListener('load', function() {
    // Aguardar renderização dos gráficos Plotly
    setTimeout(function() {
      if (window.Plotly) {
        document.querySelectorAll('.plotly-graph-div').forEach(function(div) {
          const id = div.id;
          if (id && window.Plotly) {
            try {
              // Forçar redesenho inicial para garantir renderização
              Plotly.redraw(div);
            } catch (e) {
              // Ignorar erros
            }
          }
        });
      }
      ensurePlotlyVisible();
    }, 2000);
  });
  
  // Também garantir visibilidade quando o DOM estiver pronto
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensurePlotlyVisible);
  } else {
    ensurePlotlyVisible();
  }
})();

