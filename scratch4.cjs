const fs = require('fs');
const path = require('path');
const file_path = path.join(__dirname, 'src', 'imports', 'Html→Body.tsx');
let content = fs.readFileSync(file_path, 'utf-8');

const dynamicImageDef = `function DynamicImage({ index, defaultSrc, className }: { index: number, defaultSrc: string, className: string }) {\n  const content = loadEditableContent();\n  const imageUrl = content.images[index]?.url || defaultSrc;\n  const shopUrl = content.links[index]?.url || "#";\n  const validUrl = shopUrl === "#" ? "#" : (shopUrl.match(/^(http|https|mailto):/) ? shopUrl : "https://" + shopUrl);\n  return (\n    <a href={validUrl} target="_blank" rel="noreferrer" style={{ pointerEvents: 'auto', display: 'contents' }}>\n      <img alt="" className={className} src={imageUrl} />\n    </a>\n  );\n}\n`;

if (!content.includes('DynamicImage')) {
  content = content.replace('function ShopLink', dynamicImageDef + '\nfunction ShopLink');
}

const imagesMap = [
  { fn: 'AdBb0UgmDaIcWolgZv8TlVvTnZ3Z0DToLVsZNsvF6YujkWjSe5JKn55Dhd8TkciDvOw4PEp357Y1DLoQjUnDlvgxdm831E1UvUEh0Qi764Yk6Li6DvjQteq5J4YSJuIKqynFj6Vqt7RPl04LclxP7R9IjgyAcgIwH9BUlxNuZq5LKxIdMdEhGcu7HRm3LSvgYqTMhANzD5VNn4Hghui3FKawAxzItRniLLrbr9KiUo3IcGzN8HnhuPwMaApfrWmbXdkdPc7X', idx: 0, imgVar: 'imgAdBb0UgmDaIcWolgZv8TlVvTnZ3Z0DToLVsZNsvF6YujkWjSe5JKn55Dhd8TkciDvOw4PEp357Y1DLoQjUnDlvgxdm831E1UvUEh0Qi764Yk6Li6DvjQteq5J4YSJuIKqynFj6Vqt7RPl04LclxP7R9IjgyAcgIwH9BUlxNuZq5LKxIdMdEhGcu7HRm3LSvgYqTMhANzD5VNn4Hghui3FKawAxzItRniLLrbr9KiUo3IcGzN8HnhuPwMaApfrWmbXdkdPc7X', className: 'absolute h-full left-[-37.88%] max-w-none top-0 w-[175.76%]' },
  { fn: 'AdBb0UipFtcKqWv6XXj79IrfC0TncTlPjrHlN9LrRpV5QVakXy4UOi405IpmylyG21GwdqzfFg2P8De51MwExPzuoKlr4Bv6J23AtO9Km2OeIDiWkHd1VfshvdPrgYpVfGnAY2BMPoL8C69VIc9IgimoCsItAwYpj6Jsk1SEjxm9XbMnWjXrTfA5XXa4HiVYp9JhVt1ThGVkZcoLu6R1IUfmp7ZOtNoCIlJgbEdxO6B1PJoz25GHukBv3FxqiG0Ab5BeNwQ', idx: 1, imgVar: 'imgAdBb0UipFtcKqWv6XXj79IrfC0TncTlPjrHlN9LrRpV5QVakXy4UOi405IpmylyG21GwdqzfFg2P8De51MwExPzuoKlr4Bv6J23AtO9Km2OeIDiWkHd1VfshvdPrgYpVfGnAY2BMPoL8C69VIc9IgimoCsItAwYpj6Jsk1SEjxm9XbMnWjXrTfA5XXa4HiVYp9JhVt1ThGVkZcoLu6R1IUfmp7ZOtNoCIlJgbEdxO6B1PJoz25GHukBv3FxqiG0Ab5BeNwQ', className: 'absolute left-0 max-w-none size-full top-0' },
  { fn: 'AdBb0UhUmBu0GDRseDqCvZxjzpFax5GjFwsyw65X1KKvipNzncW19C3IPcw8MWbEhLz4Tq4Pl6LlByc6LRhFjIYvZKpF6MEVlarQrcfjmtZlOlqWvjZf44BvQid9ME4KdqjiyFynws7YZd0VEePtTjVmyxHbcAqvLu4Op4FIfXcmtkFp7DdTcSaqoxKo6HI9NTnO4DaIawCnyrcqckNatYapTgBe6GjwaGszKqR6SQAhJw0G8Jmxe2XjWrtmXjd90HbInInZkFg', idx: 2, imgVar: 'imgAdBb0UhUmBu0GDRseDqCvZxjzpFax5GjFwsyw65X1KKvipNzncW19C3IPcw8MWbEhLz4Tq4Pl6LlByc6LRhFjIYvZKpF6MEVlarQrcfjmtZlOlqWvjZf44BvQid9ME4KdqjiyFynws7YZd0VEePtTjVmyxHbcAqvLu4Op4FIfXcmtkFp7DdTcSaqoxKo6HI9NTnO4DaIawCnyrcqckNatYapTgBe6GjwaGszKqR6SQAhJw0G8Jmxe2XjWrtmXjd90HbInInZkFg', className: 'absolute left-0 max-w-none size-full top-0' },
  { fn: 'AdBb0UjycgK0HKEb0NtwnwcOpOiBaXx07H6QsSzVg4UrtOfCu2K0GhGdDqeKc4Uqmrbm36PKMlOatO4EibWufmPaN3S1CZQEcIxjJKf8Boa3GqFzueTxAaFy2O7Ea0G9E7W4Bj2JzpY3BlfcTgClogpXcfl8VPC4Pz9UzbDxAkYfeoyvFfOn5IDauFwdr0LFzVWak6Kfzsstwu4Yy1KRjh0WPwtSzwSnQ2Yc2XvEfpB1CoPqDqXuJJvf4NUk8CxeSxRmCilhcUw', idx: 3, imgVar: 'imgAdBb0UjycgK0HKEb0NtwnwcOpOiBaXx07H6QsSzVg4UrtOfCu2K0GhGdDqeKc4Uqmrbm36PKMlOatO4EibWufmPaN3S1CZQEcIxjJKf8Boa3GqFzueTxAaFy2O7Ea0G9E7W4Bj2JzpY3BlfcTgClogpXcfl8VPC4Pz9UzbDxAkYfeoyvFfOn5IDauFwdr0LFzVWak6Kfzsstwu4Yy1KRjh0WPwtSzwSnQ2Yc2XvEfpB1CoPqDqXuJJvf4NUk8CxeSxRmCilhcUw', className: 'absolute left-0 max-w-none size-full top-0' },
  { fn: 'HelloKittyAndKuromiThemedPinkRideOnToysForKids', idx: 4, imgVar: 'imgHelloKittyAndKuromiThemedPinkRideOnToysForKids', className: 'absolute left-0 max-w-none size-full top-0' },
  { fn: 'RemoteControlledBlackOffRoadMonsterTruck', idx: 5, imgVar: 'imgRemoteControlledBlackOffRoadMonsterTruck', className: 'absolute left-0 max-w-none size-full top-0' },
  { fn: 'CinnamorollThemedToyCafe', idx: 6, imgVar: 'imgCinnamorollThemedToyCafe', className: 'absolute h-full left-[-1.41%] max-w-none top-0 w-[102.81%]' },
  { fn: 'ChildrensProjectionDrawingTableWithKuromiTheme', idx: 7, imgVar: 'imgChildrensProjectionDrawingTableWithKuromiTheme', className: 'absolute left-0 max-w-none size-full top-0' }
];

for (const { fn, idx, imgVar, className } of imagesMap) {
  const findStr = `<img alt="" className="${className}" src={${imgVar}} />`;
  const replaceStr = `<DynamicImage index={${idx}} defaultSrc={${imgVar}} className="${className}" />`;
  content = content.replace(findStr, replaceStr);
}

fs.writeFileSync(file_path, content, 'utf-8');
console.log('Success');
