# Interface এবং Type-এর মধ্যে পার্থক্য:
 1. interface মূলত অবজেক্টের স্ট্রাকচার নির্ধারণ করার জন্য ব্যবহৃত হয়, যেখানে type দিয়ে প্রিমিটিভ, ইউনিয়ন, টিউপলসহ আরও নানা ধরনের টাইপ তৈরি করা যায়।
 2. interface কে extend করা খুব সহজ, কিন্তু type কে extend করতে গেলে intersection (&) ব্যবহার করতে হয়।
 3. একই নামে একাধিক interface ঘোষণা করলে TypeScript সেগুলোকে merge করে, কিন্তু type এর ক্ষেত্রে একই নামে পুনরায় ঘোষণা করলে error দেয়।
 4. Type alias দিয়ে union (A | B) বা intersection (A & B) তৈরি করা যায়—interface দিয়ে তা করা যায় না।
 5. সাধারণত object structure এর ক্ষেত্রে interface ভালো, আর জটিল টাইপ সিস্টেমের জন্য type বেশি ব্যবহারযোগ্য।

```ts

interface User {
  name: string;
  age: number;
}

interface User {
  isActive: boolean;
}
// এখন User-এ 3টি property রয়েছে

type Admin = {
  name: string;
  role: string;
};

```



# keyof কীওয়ার্ডের ব্যবহার:
1. keyof কোনো object-এর সমস্ত key-কে union টাইপে ("key1" | "key2") রিটার্ন করে।
2. ভুল key ব্যবহার করলে আগেই error দেখায়।
3. Object টাইপ পরিবর্তন করলে keyof টাইপও স্বয়ংক্রিয়ভাবে আপডেট হয়ে যায়।

 ```ts
   type User = {
  name: string;
  age: number;
};

type UserKeys = keyof User;

```



