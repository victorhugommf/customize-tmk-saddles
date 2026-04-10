import React, { useState, useRef, useEffect } from 'react';
import { useSaddleForm } from '../../store/useSaddleForm';
import { STEP_LABELS, type StepId } from '../../types/saddle';
import styles from './WizardSummary.module.css';

export function WizardSummary() {
  const { formData, currentStep, language, isToolingSkipped } = useSaddleForm();
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 1024;
  const [collapsed, setCollapsed] = useState(isMobile);
  const [canScroll, setCanScroll] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const { customer, specs, design, tooling, liningRigging, accessories, finish } = formData;
  const isPt = language === 'pt';

  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    const check = () => setCanScroll(el.scrollHeight > el.clientHeight + 10);
    check();
    const obs = new ResizeObserver(check);
    obs.observe(el);
    el.addEventListener('scroll', () => {
      setCanScroll(el.scrollTop + el.clientHeight < el.scrollHeight - 10);
    });
    return () => obs.disconnect();
  }, [collapsed]);

  // Count completed steps
  const totalSteps = 9;
  const completedSteps = ([1,2,3,4,5,6,7,8,9] as StepId[]).filter((id) => {
    if (id === 4 && isToolingSkipped()) return false;
    return id < currentStep;
  }).length;

  const currentLabel = STEP_LABELS[currentStep];
  const currentFocus = isPt ? currentLabel.pt : currentLabel.en;

  // Build sections — only show filled values
  type Row = { label: string; value: string };
  type Section = { title: string; rows: Row[] };

  const sections: Section[] = [];

  const add = (title: string, pairs: [string, string | undefined][]) => {
    const rows = pairs
      .filter(([, v]) => !!v)
      .map(([label, value]) => ({ label, value: value! }));
    if (rows.length) sections.push({ title, rows });
  };

  add(isPt ? 'Cliente' : 'Customer', [
    [isPt ? 'Nome' : 'Name',     customer.customerName],
    [isPt ? 'Telefone' : 'Phone', customer.phone],
    ['Email',                     customer.email],
    [isPt ? 'Endereço' : 'Address', customer.address?.split('\n')[0]],
  ]);

  add(isPt ? 'Especificações' : 'Saddle Specs', [
    [isPt ? 'Assento' : 'Seat Size',  specs.seatSize ? `${specs.seatSize}"` : undefined],
    [isPt ? 'Armacao' : 'Tree',       specs.treeType],
    ['Gullet',                         specs.gulletSize],
    [isPt ? 'Modelo' : 'Build',       specs.saddleBuild],
    [isPt ? 'Estilo' : 'Style',       specs.style],
  ]);

  add(isPt ? 'Personalização' : 'Design', [
    [isPt ? 'Aba' : 'Skirt',          design.skirtStyle],
    ['Cantle',                          design.cantleStyle],
    [isPt ? 'Paralama' : 'Fender',    design.fenderStyle],
    [isPt ? 'Altura' : 'Fender H.',   design.fenderHeight],
    [isPt ? 'Estribo' : 'Stirrup',    design.stirrups],
    ['Jockey',                          design.jockeySeat],
    [isPt ? 'Assento' : 'Seat Style', design.seatStyle],
    [isPt ? 'Cor' : 'Seat Color',     design.seatOptions],
  ]);

  if (!isToolingSkipped()) {
    add(isPt ? 'Bordado' : 'Tooling', [
      [isPt ? 'Cobertura' : 'Coverage',  tooling.tooledCoverage],
      [isPt ? 'Couro' : 'Leather',       tooling.leatherColor],
      [isPt ? 'Padrão' : 'Pattern',      tooling.toolingPattern],
      [isPt ? 'Borda' : 'Border',        tooling.toolingPatternBorder],
    ]);
  }

  add(isPt ? 'Forro & Rigging' : 'Lining & Rigging', [
    [isPt ? 'Forro' : 'Lining',   liningRigging.liningType],
    ['Rigging',                     liningRigging.riggingStyle],
  ]);

  add(isPt ? 'Acessórios' : 'Accessories', [
    [isPt ? 'Tenteado' : 'Buckstitch', accessories.buckstitching],
    [isPt ? 'Tachas' : 'Studs',        accessories.studs],
    [isPt ? 'Cor Tachas' : 'Studs Color', accessories.studsColors],
  ]);

  add(isPt ? 'Acabamento Traseiro' : 'Saddle Back', [
    [isPt ? 'Back Cinch' : 'Back Cinch',  finish.backCinch],
    [isPt ? 'Back Skirt' : 'Back Skirt',  finish.backSkirt],
    [isPt ? 'Concho' : 'Concho',          finish.conchos ? `#${finish.conchos}` : undefined],
    [isPt ? 'Envio' : 'Shipping',         finish.shippingMethod],
    [isPt ? 'Pagamento' : 'Payment',      finish.paymentMethod],
  ]);

  const price = finish.price ?? 0;

  return (
    <aside className={styles.summary}>
      {/* Header */}
      <div className={styles.head}>
        <div>
          <span className={styles.kicker}>{isPt ? 'RESUMO' : 'SUMMARY'}</span>
          <h3>{isPt ? 'Visao do pedido' : 'Order Overview'}</h3>
        </div>
        <button
          className={styles.toggleBtn}
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? 'Expand' : 'Collapse'}
        >
          {collapsed ? '+' : '−'}
        </button>
      </div>

      {/* Collapsible content */}
      <div className={`${styles.collapsible} ${collapsed ? styles.collapsed : styles.expanded}`}>
          {/* Stats cards */}
          <div className={styles.stats}>
            <div className={styles.statCard}>
              <strong>{completedSteps}/{totalSteps}</strong>
              <span>{isPt ? 'etapas prontas' : 'steps ready'}</span>
            </div>
            <div className={styles.statCard}>
              <strong>{currentFocus}</strong>
              <span>{isPt ? 'foco atual' : 'current focus'}</span>
            </div>
          </div>

          {/* Sections */}
          {sections.length === 0 ? (
            <p className={styles.empty}>
              {isPt ? 'Nenhuma seleção ainda.' : 'No selections yet.'}
            </p>
          ) : (
            <div className={styles.body} ref={bodyRef}>
              {sections.map((sec) => (
                <div key={sec.title} className={styles.section}>
                  {sec.rows.map(({ label, value }) => (
                    <div key={label} className={styles.row}>
                      <span className={styles.rowLabel}>{label}:</span>
                      <span className={styles.rowValue}>{value}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {/* Scroll indicator */}
          {canScroll && <div className={styles.scrollHint}>↓</div>}

          {/* Price */}
          {price > 0 && (
            <div className={styles.price}>
              <span>{isPt ? 'Preço Estimado' : 'Estimated Price'}</span>
              <strong>{isPt ? `R$ ${price.toFixed(2)}` : `$ ${price.toFixed(2)}`}</strong>
            </div>
          )}
      </div>
    </aside>
  );
}
