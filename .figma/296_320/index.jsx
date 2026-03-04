import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.gradient}>
      <div className={styles.eclipse} />
      <div className={styles.planet} />
    </div>
  );
}

export default Component;
