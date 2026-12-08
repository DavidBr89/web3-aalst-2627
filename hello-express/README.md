# hello-express

## Demogegevens

Beide demoaccounts krijgen standaard het wachtwoord `Pass123$`. Voor een
ander wachtwoord kun je `SEED_ADMIN_PASSWORD` of `SEED_USER_PASSWORD` instellen
met een waarde van 8 tot 128 tekens. Voer vanuit `hello-express` uit zodra
de lokale database is gestart:

```sh
yarn prisma migrate dev
yarn prisma generate
yarn prisma db seed
```

De seed maakt `admin@hogent.be` (admin) en `user@hogent.be`
(gebruiker) aan. Er zijn twaalf events, waaronder drie met **Jazz** in de
titel. De demo-gebruiker is ingeschreven voor het eerste event, dat daardoor
volzet is. De overige events hebben vrije plaatsen.

Bij opnieuw uitvoeren blijven bestaande demoaccounts en hun wachtwoorden
behouden. Events worden herkend aan hun volledige titel met het voorvoegsel
`[Demo]`, zodat bestaande plaatsentellers en inschrijvingen behouden blijven.
