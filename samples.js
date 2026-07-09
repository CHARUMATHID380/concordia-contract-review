const SAMPLES = {
    saas_tos: {
        title: "CloudApp Terms of Service",
        docType: "SaaS Terms of Service",
        riskLevel: "Medium",
        riskScore: 55,
        text: `CLOUDAPP SERVICE TERMS AND CONDITIONS
Last Updated: January 15, 2026

Welcome to CloudApp. Please read these terms carefully. By clicking "I Agree" or using our cloud hosting and collaboration software ("Service"), you agree to be bound by these Terms of Service.

1. Subscription and Fees
You agree to pay the monthly or annual subscription fees associated with your chosen plan in advance. Payments are non-refundable except as required by law. Subscription fees will automatically renew at the end of each billing cycle unless you cancel your subscription at least 30 days prior to the renewal date. CloudApp reserves the right to modify fees at any time, provided we give you 15 days' notice via email.

2. User Content License
You retain ownership of all documents, images, and files you upload to the Service ("User Content"). However, by uploading User Content, you grant CloudApp a worldwide, royalty-free, sublicensable, transferable, perpetual license to host, copy, transmit, modify, create derivative works of, and distribute your content for the sole purpose of providing, improving, and marketing the Service.

3. Unilateral Modifications
CloudApp reserves the right to modify these Terms of Service at any time. We will post modified terms on our website. Your continued use of the Service after such publication constitutes your binding acceptance of the updated Terms. If you do not agree to the updates, you must cease using the Service immediately.

4. Limitation of Liability
TO THE MAXIMUM EXTENT PERMITTED BY LAW, IN NO EVENT SHALL CLOUDAPP OR ITS AFFILIATES BE LIABLE FOR ANY INDIRECT, SPECIAL, INCIDENTAL, OR CONSEQUENTIAL DAMAGES ARISING OUT OF THE SERVICE. CLOUDAPP'S TOTAL AGGREGATE LIABILITY FOR ALL CLAIMS UNDER THIS AGREEMENT IS STRICTLY LIMITED TO THE TOTAL FEES PAID BY YOU TO CLOUDAPP IN THE THREE (3) MONTHS IMMEDIATELY PRECEDING THE EVENT GIVING RISE TO LIABILITY, OR FIFTY DOLLARS ($50), WHICHEVER IS LESS.

5. Dispute Resolution and Binding Arbitration
ALL DISPUTES ARISING OUT OF OR RELATING TO THIS AGREEMENT SHALL BE RESOLVED EXCLUSIVELY THROUGH BINDING INDIVIDUAL ARBITRATION UNDER THE AMERICAN ARBITRATION ASSOCIATION (AAA) RULES. YOU HEREBY WAIVE YOUR RIGHT TO FILE A LAWSUIT IN COURT, AND WAIVE ANY RIGHT TO PARTICIPATE IN CLASS ACTIONS, CLASS ARBITRATIONS, OR REPRESENTATIVE ACTIONS. GOVERNING LAW SHALL BE THE STATE OF DELAWARE.`,
        summary: "This Agreement governs the use of the CloudApp cloud storage and collaboration platform. Users receive a subscription to store and manage files, agreeing to pay monthly recurring fees. While the user retains raw ownership of their files, they grant the provider a broad license to copy, transmit, and modify their data. Crucially, the agreement limits the provider's financial liability to a maximum of $50 and requires all disputes to be handled in binding arbitration, eliminating the user's right to sue in court or join class actions.",
        yourObligations: [
            "Pay all recurring subscription fees in advance on a monthly or annual cycle.",
            "Formally cancel the subscription at least 30 days before the renewal date to avoid auto-billing.",
            "Take full responsibility for uploaded content, ensuring it is legal and non-infringing.",
            "Periodically monitor the terms page for updates, as continued use constitutes acceptance."
        ],
        theirObligations: [
            "Provide access to the cloud storage platform and its features.",
            "Provide at least 15 days' notice before changing any subscription pricing."
        ],
        redFlags: [
            {
                title: "Asymmetric Limitation of Liability ($50 cap)",
                severity: "High",
                quote: "CLOUDAPP'S TOTAL AGGREGATE LIABILITY... IS STRICTLY LIMITED TO THE TOTAL FEES PAID BY YOU... IN THE THREE (3) MONTHS... OR FIFTY DOLLARS ($50), WHICHEVER IS LESS.",
                reason: "If the provider suffers a major data breach, loses all your critical business files, or causes substantial financial damage, you can only recover a maximum of $50. This shifts almost all operating risk to you."
            },
            {
                title: "Mandatory Arbitration & Class Action Waiver",
                severity: "High",
                quote: "ALL DISPUTES... SHALL BE RESOLVED EXCLUSIVELY THROUGH BINDING INDIVIDUAL ARBITRATION... YOU HEREBY WAIVE YOUR RIGHT TO FILE A LAWSUIT IN COURT, AND WAIVE ANY RIGHT TO PARTICIPATE IN CLASS ACTIONS.",
                reason: "You give up the right to go to court, have a jury trial, or participate in class-action lawsuits. Arbitration is private, expensive, and historically favors the corporate side."
            },
            {
                title: "Broad Permanent Content License",
                severity: "Medium",
                quote: "...you grant CloudApp a worldwide, royalty-free, sublicensable, transferable, perpetual license to host, copy, transmit, modify, create derivative works of, and distribute your content for the sole purpose of providing, improving, and marketing...",
                reason: "A 'perpetual' and 'transferable' license means the company can continue to use, modify, and distribute your data even after you close your account. Allowing them to use content to 'market the Service' could expose sensitive information."
            },
            {
                title: "Unilateral Terms Changes Without Direct Notice",
                severity: "Medium",
                quote: "CloudApp reserves the right to modify these Terms of Service at any time. We will post modified terms on our website. Your continued use... constitutes your binding acceptance...",
                reason: "They are not required to email you when terms change. They can alter critical pricing, data privacy, or usage clauses, and your continued usage acts as silent agreement to those changes."
            }
        ],
        questions: [
            {
                text: "Can I opt out of the arbitration clause, and is there an official opt-out address?",
                target: "Support / Customer Success"
            },
            {
                text: "Does the service offer a formal Service Level Agreement (SLA) promising uptime, and are there credits if it fails?",
                target: "Sales Representative"
            },
            {
                text: "Since the data license allows marketing use, can I opt out of having my private documents utilized for marketing?",
                target: "Privacy Officer / Customer Support"
            }
        ]
    },
    
    residential_lease: {
        title: "Standard Residential Lease Agreement",
        docType: "Residential Lease",
        riskLevel: "High",
        riskScore: 82,
        text: `RESIDENTIAL LEASE AGREEMENT
This Lease Agreement (the "Lease") is made on June 1, 2026, between Oakwood Properties LLC ("Landlord") and the signing tenant ("Tenant").

1. Term & Automatic Renewal
The Lease is for a term of twelve (12) months starting July 1, 2026. This Lease shall automatically renew on a month-to-month basis at a rate 15% higher than the prior rent, unless either party provides written notice of non-renewal at least sixty (60) days prior to the expiration of the current term.

2. Rent, Late Fees, and Returned Checks
Tenant agrees to pay $2,200 per month on the first day of each month. If rent is not received by 11:59 PM on the 2nd day of the month, a late fee of $150 shall immediately accrue, plus an additional $20 per day until rent is paid in full.

3. Landlord Access
Landlord and their agents shall have the right to enter the Premises at any time, with or without notice, for the purposes of inspection, maintenance, repairs, or showing the property to prospective tenants or buyers.

4. Legal Fees and Indemnity
In the event of any dispute or legal action brought by Landlord to enforce the terms of this Lease (including eviction), Tenant agrees to pay all of Landlord's legal expenses, court costs, and attorney's fees, regardless of which party prevails in the action.

5. Maintenance and Alterations
Tenant accepts the property in 'as-is' condition. Tenant is responsible for all minor maintenance and repairs under $250, including lightbulbs, filters, appliance servicing, and minor plumbing blockages. Tenant shall not perform any painting or modifications to the structure without prior written consent.`,
        summary: "This is a 12-month residential rental contract. Rent is due on the 1st of the month, with steep late fees starting on the 3rd. The lease automatically renews with a 15% price hike unless notice is given 60 days in advance. The agreement contains high-risk clauses, including landlord access to the property at any time without notice, tenant liability for all minor repairs under $250, and a clause forcing the tenant to pay all of the landlord's legal and attorney fees even if the tenant wins a court dispute.",
        yourObligations: [
            "Pay $2,200 monthly rent in full by the 1st of each month.",
            "Provide written notice of non-renewal exactly 60 days before the lease ends to avoid auto-renewal.",
            "Cover the cost of all minor repairs and maintenance items under $250.",
            "Pay the landlord's legal fees in any dispute, even if you win the case."
        ],
        theirObligations: [
            "Provide possession of the leased premises for the 12-month term.",
            "Maintain structural elements of the building and major utilities (heating, structural plumbing) over $250."
        ],
        redFlags: [
            {
                title: "Tenant Pays Landlord's Prevailing & Non-Prevailing Legal Fees",
                severity: "High",
                quote: "Tenant agrees to pay all of Landlord's legal expenses, court costs, and attorney's fees, regardless of which party prevails in the action.",
                reason: "If the landlord wrongfully sues you (or tries to evict you illegally) and you win the court case, this clause forces you to pay the landlord's attorney fees anyway. This is extremely unfair and illegal in many jurisdictions, but remains highly risky."
            },
            {
                title: "Unrestricted Landlord Entry Without Notice",
                severity: "High",
                quote: "Landlord and their agents shall have the right to enter the Premises at any time, with or without notice, for the purposes of inspection, maintenance, repairs...",
                reason: "This destroys your right to quiet enjoyment and privacy. Standard rental laws require a 24-to-48-hour advance notice for non-emergency entries. Entering 'at any time without notice' is highly invasive."
            },
            {
                title: "Auto-Renewal with 15% Rent Escalation",
                severity: "Medium",
                quote: "This Lease shall automatically renew on a month-to-month basis at a rate 15% higher than the prior rent, unless either party provides written notice... 60 days prior...",
                reason: "If you miss the 60-day notice window by even a day, you are locked into a month-to-month term with a mandatory 15% rent increase. It requires active tracking to prevent costly auto-renewals."
            },
            {
                title: "Tenant Liability for Repairs Under $250",
                severity: "Medium",
                quote: "Tenant is responsible for all minor maintenance and repairs under $250, including lightbulbs, filters, appliance servicing, and minor plumbing...",
                reason: "You are paying to maintain the landlord's property. If an appliance breaks down or a pipe leaks, you must cover the first $250 of the repair bill, which is normally the landlord's legal duty to provide a habitable dwelling."
            }
        ],
        questions: [
            {
                text: "Can we amend Section 3 to require a mandatory 24-hour written notice prior to any non-emergency entry?",
                target: "Landlord / Property Manager"
            },
            {
                text: "Can we strike the clause requiring the tenant to pay legal fees regardless of who wins, and change it to 'the prevailing party shall be entitled to recover fees'?",
                target: "Landlord / Real Estate Lawyer"
            },
            {
                text: "Does the local tenant protection law or city code override the tenant maintenance fee ($250 repair clause)?",
                target: "Local Tenant Union / Housing Lawyer"
            }
        ]
    },

    nda: {
        title: "Mutual Non-Disclosure Agreement",
        docType: "NDA (Non-Disclosure Agreement)",
        riskLevel: "Low",
        riskScore: 28,
        text: `MUTUAL NON-DISCLOSURE AGREEMENT
This Mutual Non-Disclosure Agreement ("Agreement") is entered into by and between AlphaTech Corp and Beta Solutions ("Parties") to evaluate a potential business relationship.

1. Definition of Confidential Information
"Confidential Information" refers to any proprietary information, technical data, trade secrets, designs, customer lists, or business plans disclosed by one party ("Disclosing Party") to the other ("Receiving Party"), whether orally or in writing, that is marked as confidential or should reasonably be understood to be confidential.

2. Exceptions to Confidentiality
Confidential Information does not include information that: (a) is or becomes publicly known through no breach of this Agreement; (b) was already in the Receiving Party's possession prior to disclosure; (c) is independently developed without use of the Confidential Information; or (d) is required to be disclosed by law.

3. Standard of Care & Use Limits
The Receiving Party shall protect the Confidential Information using the same degree of care (but no less than a reasonable standard) it uses to protect its own sensitive data. Information shall only be disclosed to employees with a strict "need to know" and who are bound by matching confidentiality obligations.

4. Term and Survival
This Agreement governs disclosures made within one (1) year of the Effective Date. The Receiving Party's obligations of confidentiality shall survive the termination of this Agreement and remain in effect for a period of three (3) years from the date of disclosure.

5. Return of Materials
Upon written request, the Receiving Party shall promptly return or destroy all physical and digital copies of Confidential Information, and certify such destruction in writing.`,
        summary: "This is a balanced, mutual Non-Disclosure Agreement (NDA) between two businesses evaluating a partnership. Both sides agree to protect any confidential business or technical info shared. The contract defines what qualifies as confidential and outlines standard exceptions (like information already in the public domain). The obligation to keep the shared information secret lasts for 3 years from the date it is disclosed, which is a standard commercial timeline.",
        yourObligations: [
            "Protect the other party's marked or obviously sensitive information using reasonable care.",
            "Only share their info with staff who need to see it and are bound by confidentiality.",
            "Delete or return all shared documents upon receiving a written request."
        ],
        theirObligations: [
            "Apply the exact same standard of care to protect your confidential files.",
            "Delete or return your files upon your written request."
        ],
        redFlags: [
            {
                title: "Oral Disclosures Undefined",
                severity: "Low",
                quote: "...whether orally or in writing, that is marked as confidential or should reasonably be understood to be confidential.",
                reason: "If a party shares info orally, there is no physical record. Without a clause requiring oral disclosures to be confirmed in writing within 15 days, disagreements can arise over what was actually said and whether it was confidential."
            },
            {
                title: "3-Year Confidentiality Term After Termination",
                severity: "Low",
                quote: "The Receiving Party's obligations of confidentiality shall survive... for a period of three (3) years from the date of disclosure.",
                reason: "A 3-year term is standard, but you must ensure you have a calendar tracking system. If you receive information, you remain legally bound to secrecy for three years even if the partnership fails immediately."
            }
        ],
        questions: [
            {
                text: "Should we add a clause requiring that any oral confidential disclosures must be followed up in writing within 15 days to remain protected?",
                target: "Other Party / Legal Counsel"
            },
            {
                text: "Are there automated systems in place to securely delete digital remnants from backup servers upon request?",
                target: "IT Director"
            }
        ]
    }
};
