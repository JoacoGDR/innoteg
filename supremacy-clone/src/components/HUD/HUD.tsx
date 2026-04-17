import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import styles from './HUD.module.css';

export const HUD: React.FC = () => {
  const { selectedProvinceId, playerResources, setSelectedProvinceId } = useGameStore();

  return (
    <div className={styles.hudContainer}>
      {/* Top Resource Bar */}
      <div className={styles.resourceBar}>
        <div className={styles.resourceItem}>
          <span className={styles.resourceLabel}>Grain:</span>
          <span className={styles.resourceValue}>{playerResources.grain}</span>
        </div>
        <div className={styles.resourceItem}>
          <span className={styles.resourceLabel}>Fish:</span>
          <span className={styles.resourceValue}>{playerResources.fish}</span>
        </div>
        <div className={styles.resourceItem}>
          <span className={styles.resourceLabel}>Iron:</span>
          <span className={styles.resourceValue}>{playerResources.iron}</span>
        </div>
        <div className={styles.resourceItem}>
          <span className={styles.resourceLabel}>Wood:</span>
          <span className={styles.resourceValue}>{playerResources.wood}</span>
        </div>
        <div className={styles.resourceItem}>
          <span className={styles.resourceLabel}>Coal:</span>
          <span className={styles.resourceValue}>{playerResources.coal}</span>
        </div>
        <div className={styles.resourceItem}>
          <span className={styles.resourceLabel}>Oil:</span>
          <span className={styles.resourceValue}>{playerResources.oil}</span>
        </div>
        <div className={styles.resourceItem}>
          <span className={styles.resourceLabel}>Gas:</span>
          <span className={styles.resourceValue}>{playerResources.gas}</span>
        </div>
        <div className={styles.resourceItem}>
          <span className={styles.resourceLabel}>Money:</span>
          <span className={styles.resourceValue}>${playerResources.money}</span>
        </div>
      </div>

      {/* Province Detail Drawer */}
      {selectedProvinceId && (
        <div className={styles.drawer}>
          <div className={styles.drawerHeader}>
            <h2 className={styles.drawerTitle}>Province Details</h2>
            <button 
              className={styles.closeButton}
              onClick={() => setSelectedProvinceId(null)}
            >
              ×
            </button>
          </div>
          <div className={styles.drawerContent}>
            <p><strong>ID:</strong> {selectedProvinceId}</p>
            <p>More details about the province will go here.</p>
            
            <div className={styles.actionButtons}>
              <button className={styles.actionButton}>Build Infrastructure</button>
              <button className={styles.actionButton}>Recruit Units</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
