import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.frame}>
      <div className={styles.group3}>
        <p className={styles.home}>Home</p>
        <p className={styles.home}>about</p>
      </div>
      <p className={styles.text}>
        Hi,
        <br />
        作品集
      </p>
      <div className={styles.autoWrapper}>
        <img src="../image/mmbn5dt8-c71mvre.svg" className={styles.rectangle41} />
        <img src="../image/mmbn5dt8-wl158md.svg" className={styles.rectangle43} />
        <img src="../image/mmbn5dt8-gmhj36v.svg" className={styles.union} />
        <img src="../image/mmbn5dt8-lr1tu9a.svg" className={styles.union2} />
        <img src="../image/mmbn5dt8-wlakbts.svg" className={styles.group25} />
        <div className={styles.union3}>
          <p className={styles.text2}>
            平面&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;001
          </p>
        </div>
        <div className={styles.union4}>
          <p className={styles.text2}>
            宣传册&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;001
          </p>
        </div>
        <div className={styles.group24}>
          <div className={styles.rectangle45}>
            <p className={styles.text3}>
              文创&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;001
            </p>
          </div>
          <img src="../image/mmbn5dt8-27svssn.svg" className={styles.rectangle44} />
        </div>
      </div>
      <img src="../image/mmbn5dt8-sta0rr9.svg" className={styles.rectangle42} />
      <div className={styles.line2} />
      <div className={styles.group21}>
        <div className={styles.group16}>
          <p className={styles.email}>Email</p>
          <p className={styles.zhaomou001GmailCom}>zhaomou001@gmail.com</p>
        </div>
        <div className={styles.group17}>
          <p className={styles.email}>Instagram</p>
          <p className={styles.zhaomou001GmailCom}>@Blankoz</p>
        </div>
        <div className={styles.group16}>
          <p className={styles.email}>小红书</p>
          <p className={styles.zhaomou001GmailCom}>@花生怪人</p>
        </div>
        <div className={styles.group16}>
          <p className={styles.email}>bili</p>
          <p className={styles.zhaomou001GmailCom}>@追尾气的少年_</p>
        </div>
        <div className={styles.group16}>
          <p className={styles.email}>steam</p>
          <p className={styles.zhaomou001GmailCom}>@花生怪人</p>
        </div>
      </div>
    </div>
  );
}

export default Component;
