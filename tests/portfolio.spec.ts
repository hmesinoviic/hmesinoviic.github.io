import {test,expect} from '@playwright/test';
test('desktop navigation, project gallery, contact links, resume',async({page})=>{
 const errors:string[]=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/');
 await expect(page.getByRole('heading',{name:'Building software with purpose.'})).toBeVisible();
 await page.getByRole('link',{name:'Explore my work'}).click();
 await page.getByRole('button',{name:'Explore project'}).click();
 const dialog=page.getByRole('dialog');
 await expect(dialog).toBeVisible();
 await expect(dialog.getByText('Dark dashboard · 1/4')).toBeVisible();
 await dialog.getByRole('button',{name:'Next screenshot'}).click();
 await expect(dialog.getByText('Light dashboard · 2/4')).toBeVisible();
 await dialog.getByRole('button',{name:'Previous screenshot'}).click();
 await expect(dialog.getByText('Dark dashboard · 1/4')).toBeVisible();
 await page.keyboard.press('Escape');
 await expect(dialog).not.toBeVisible();
 await page.getByRole('navigation').getByRole('link',{name:'Contact'}).click();
 await expect(page.getByRole('link',{name:'Send me an email'})).toHaveAttribute('href','mailto:hasan.mesinovic@icloud.com');
 await page.getByRole('link',{name:'Résumé',exact:true}).first().click();
 await expect(page.getByRole('heading',{name:'Hasan Mesinovic'})).toBeVisible();
 await expect(page.getByRole('button',{name:'Print / save as PDF'})).toBeVisible();
 await page.getByRole('link',{name:'Back to portfolio'}).click();
 await expect(page.getByRole('heading',{name:'Building software with purpose.'})).toBeVisible();
 expect(errors).toEqual([]);
});
test.describe('mobile',()=>{
 test.use({viewport:{width:390,height:844},reducedMotion:'reduce'});
test('mobile menu, gallery and overflow',async({page})=>{
 await page.goto('/');
 await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
 await page.getByRole('button',{name:'Open menu'}).click();
 const menu=page.getByRole('navigation');
 await expect(menu.getByRole('link',{name:'Work'})).toBeVisible();
 await menu.getByRole('link',{name:'Work'}).click();
 await expect(page.getByRole('button',{name:'Open menu'})).toBeVisible();
 await page.getByRole('button',{name:'Explore project'}).click();
 await expect(page.getByRole('dialog')).toBeVisible();
 await page.getByRole('button',{name:'Close project'}).click();
 await expect(page.getByRole('dialog')).not.toBeVisible();
 await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

});
