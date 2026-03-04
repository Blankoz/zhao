import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.frame2}>
      <div className={styles.group3}>
        <p className={styles.home}>Home</p>
        <p className={styles.home}>about</p>
      </div>
      <div className={styles.autoWrapper4}>
        <div className={styles.autoWrapper}>
          <p className={styles.text}>个人经历</p>
          <p className={styles.text2}>作品集</p>
          <p className={styles.text3}>摄影集</p>
          <p className={styles.text4}>自我介绍</p>
          <p className={styles.aLifetimeDevotedToLo}>
            A lifetime devoted to love and liberty.
          </p>
        </div>
        <div className={styles.autoWrapper3}>
          <div className={styles.frame}>
            <div className={styles.autoWrapper2}>
              <div className={styles.todoS}>
                <p className={styles.tOdo}>TODO:</p>
              </div>
              <img
                src="../image/mmbi0kvg-w8o69va.png"
                className={styles.flowerLogo}
              />
            </div>
            <p className={styles.hiThisIsMySketchbook}>
              Hi,This Is My
              <br />
              Sketchbook.
            </p>
          </div>
          <img src="../image/mmbi0kvf-gd40roe.png" className={styles.group32} />
        </div>
      </div>
      <div className={styles.line1} />
      <div className={styles.group21}>
        <div className={styles.group16}>
          <p className={styles.home}>Email</p>
          <p className={styles.zhaomou001GmailCom}>zhaomou001@gmail.com</p>
        </div>
        <div className={styles.group17}>
          <p className={styles.home}>Instagram</p>
          <p className={styles.zhaomou001GmailCom}>@Blankoz</p>
        </div>
        <div className={styles.group16}>
          <p className={styles.home}>小红书</p>
          <p className={styles.zhaomou001GmailCom}>@花生怪人</p>
        </div>
        <div className={styles.group16}>
          <p className={styles.home}>bili</p>
          <p className={styles.zhaomou001GmailCom}>@追尾气的少年_</p>
        </div>
        <div className={styles.group16}>
          <p className={styles.home}>steam</p>
          <p className={styles.zhaomou001GmailCom}>@花生怪人</p>
        </div>
      </div>
    </div>
  );
}

export default Component;
