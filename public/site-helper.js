// 页面辅助功能模块 - 彩客提示卡与关键词徽章
(function () {
  const PAGE_CONFIG = {
    siteUrl: 'https://app-ckw.com',
    keywords: ['彩客', '数据分析', '实时提示', '操作指南'],
  };

  // 创建提示卡片
  function createTipCard(title, content, position) {
    const card = document.createElement('div');
    card.className = 'site-tip-card';
    card.style.cssText = `
      position: fixed;
      ${position === 'bottom' ? 'bottom: 20px; right: 20px;' : 'top: 20px; right: 20px;'}
      background: #ffffff;
      border: 1px solid #e0e0e0;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.08);
      padding: 16px 20px;
      max-width: 320px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      z-index: 9999;
      transition: opacity 0.3s ease, transform 0.3s ease;
      opacity: 0;
      transform: translateY(10px);
    `;
    card.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px;">
        <strong style="color: #1a1a1a; font-size: 15px;">${escapeHtml(title)}</strong>
        <button style="background: none; border: none; cursor: pointer; font-size: 18px; color: #999; padding: 0 0 0 8px;" aria-label="关闭提示">×</button>
      </div>
      <p style="margin: 0; color: #555; font-size: 14px; line-height: 1.5;">${escapeHtml(content)}</p>
    `;
    document.body.appendChild(card);

    // 关闭按钮
    const closeBtn = card.querySelector('button');
    closeBtn.addEventListener('click', function () {
      card.style.opacity = '0';
      card.style.transform = 'translateY(10px)';
      setTimeout(() => card.remove(), 300);
    });

    // 显示动画
    requestAnimationFrame(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    });

    return card;
  }

  // 创建关键词徽章
  function createKeywordBadges(container, keywords) {
    if (!container || !keywords || !keywords.length) return;
    const badgeGroup = document.createElement('div');
    badgeGroup.style.cssText = `
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 12px 0;
    `;
    keywords.forEach((kw) => {
      const badge = document.createElement('span');
      badge.className = 'keyword-badge';
      badge.textContent = kw;
      badge.style.cssText = `
        display: inline-block;
        background: #f0f4ff;
        color: #2c5f8a;
        border: 1px solid #d6e3f5;
        border-radius: 20px;
        padding: 4px 14px;
        font-size: 13px;
        font-weight: 500;
        letter-spacing: 0.3px;
        transition: background 0.2s;
      `;
      badge.addEventListener('mouseenter', function () {
        this.style.background = '#dce8f8';
      });
      badge.addEventListener('mouseleave', function () {
        this.style.background = '#f0f4ff';
      });
      badgeGroup.appendChild(badge);
    });
    container.appendChild(badgeGroup);
  }

  // 简单转义函数（防止XSS）
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(text));
    return div.innerHTML;
  }

  // 访问说明 - 在页面加载完成后自动执行
  function showAccessGuide() {
    const guideTitle = '欢迎使用彩客平台';
    const guideContent =
      `本页面提供数据提示与导航辅助。更多功能请访问 ${PAGE_CONFIG.siteUrl} 。` +
      '当前为辅助提示卡片示例，可自由关闭。';
    createTipCard(guideTitle, guideContent, 'top');

    // 在页面合适位置插入关键词徽章（例如找到 body 或 main 区域）
    const mainContent =
      document.querySelector('main') ||
      document.querySelector('.content') ||
      document.querySelector('#app') ||
      document.body;
    const badgeContainer = document.createElement('div');
    badgeContainer.style.margin = '16px 0 8px 0';
    // 尝试插入到 main 内部开头
    if (mainContent && mainContent.firstChild) {
      mainContent.insertBefore(badgeContainer, mainContent.firstChild);
    } else if (mainContent) {
      mainContent.appendChild(badgeContainer);
    }
    createKeywordBadges(badgeContainer, PAGE_CONFIG.keywords);
  }

  // 在 DOM 完全加载后执行
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', showAccessGuide);
  } else {
    showAccessGuide();
  }
})();