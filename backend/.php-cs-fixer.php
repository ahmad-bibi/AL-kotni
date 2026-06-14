<?php

/**
 * Configuration file for PHP CS Fixer.
 *
 * @see https://cs.symfony.com/doc/config.html
 */

$finder = (new PhpCsFixer\Finder())
    ->in(__DIR__) // طبق القواعد على جميع ملفات PHP في المجلد الحالي
    ->exclude(['vendor']) // استثناء مجلد vendor
    ->exclude(['storage']) // استثناء مجلد storage في لارافيل مثلا
    ->exclude(['node_modules']); // استثناء مجلد node_modules في حالة وجوده

return (new PhpCsFixer\Config())
    ->setFinder($finder)
    ->setRiskyAllowed(true) // يسمح باستخدام القواعد الخطرة (غير مطلوبة للتنسيق)
    ->setIndent("    ") // استخدم 4 مسافات للمسافة البادئة (مطلوب لـ PSR-12)[reference:1][reference:2]
    ->setLineEnding("\n") // استخدم نهاية سطر بنظام Unix (LF)[reference:3]
    ->setRules([

        // ==================== قواعد أساسية (Built-in Rule Sets) ====================
        '@PSR12' => true, // يطبق معيار PSR-12 الحديث كأساس[reference:4][reference:5].
        // ملاحظة: @PSR12 قد لا يضيف سطرًا فارغًا تلقائيًا بعد علامة PHP، لذلك سنضيفه في القواعد التالية[reference:6].

        // ==================== قواعد المسافات البادئة (Indentation) ====================
        'indentation_type' => true, // تأكد من استخدام نوع موحد للمسافات البادئة[reference:7].

        // ==================== قواعد الأسطر الفارغة (Blank Lines) ====================
        // --- بعد Namespace ---
        'blank_line_after_namespace' => true, // يجب أن يكون هناك سطر فارغ واحد بعد إعلان الـ namespace[reference:8][reference:9].

        // --- بعد علامة PHP المفتوحة ---
        'blank_line_after_opening_tag' => true, // تأكد من عدم وجود كود في نفس سطر علامة <?php وأن يتبعها سطر فارغ[reference:10].

        // --- إزالة الأسطر الفارغة الزائدة ---
        'no_extra_blank_lines' => true, // يزيل الأسطر الفارغة الزائدة في الأماكن غير المرغوب فيها (مثل بداية أو نهاية الدوال، والاستخدامات المتعددة...)[reference:11][reference:12].
        // لتكوين أكثر تحديدًا للأماكن المسموح بها، يمكن استخدام 'no_extra_blank_lines' => ['tokens' => ['extra', 'use', ...]] (اختياري)[reference:13].

        // --- قبل العبارات (Statements) ---
        'blank_line_before_statement' => [ // أضف سطرًا فارغًا قبل بعض العبارات المحددة
            'statements' => ['return', 'try', 'if', 'while', 'for', 'foreach', 'switch', 'throw'], // أضف سطرًا قبل return, try, if, while, for, foreach, switch, throw[reference:14].
        ],

        // --- فصل عناصر الكلاس (Class) ---
        'class_attributes_separation' => [ // افصل عناصر الكلاس (الثوابت، الخصائص، الدوال) بسطر فارغ واحد[reference:15].
            'elements' => ['const' => 'one', 'method' => 'one', 'property' => 'one', 'trait_import' => 'none', 'case' => 'none'], // فصل الثوابت، الخصائص، والدوال بسطر واحد. لا تفصل الاستيرادات أو الحالات.
        ],

        // --- سطر فارغ في نهاية الملف ---
        'single_blank_line_at_eof' => true, // تأكد من وجود سطر فارغ واحد فقط في نهاية ملف PHP الذي لا يحتوي على علامة إغلاق[reference:16].

        // ==================== قواعد المسافات (Spacing) ====================
        // --- حول المعاملات الثنائية (Binary Operators) ---
        'binary_operator_spaces' => [ // حول المعاملات الثنائية (مثل =، +، -، *، /، ..) بمسافة واحدة على الأقل حولها[reference:17][reference:18].
            'default' => 'single_space', // الاستراتيجية الافتراضية: مسافة واحدة حول جميع المعاملات الثنائية.
            // يمكن تخصيص معاملات محددة (اختياري):
            // 'operators' => ['=>' => 'align_single_space', '=' => 'align_single_space'],
        ],

        // --- حول عمليات تحويل الأنواع (Casts) ---
        'cast_spaces' => ['space' => 'single'], // أضف مسافة واحدة بين عملية التحويل (مثل (int)) والمتغير[reference:19].

        // --- إزالة المسافات الزائدة في نهاية الأسطر ---
        'no_trailing_whitespace' => true, // يجب ألا توجد مسافات زائدة في نهاية الأسطر غير الفارغة[reference:20][reference:21].

        // ==================== قواعد إضافية (Optional but Recommended) ====================
        // --- صيغة المصفوفات (Array Syntax) ---
        'array_syntax' => ['syntax' => 'short'], // استخدم الصيغة القصيرة للمصفوفات ([] بدلاً من array())[reference:22].

        // --- ترتيب الاستيرادات (Imports) ---
        'ordered_imports' => ['sort_algorithm' => 'alpha'], // رتب الاستيرادات (use statements) ترتيبًا أبجديًا.
        // 'single_line_after_imports' => true, // قد تتداخل هذه القاعدة مع 'no_extra_blank_lines'، لذا من الأفضل استخدام 'blank_line_after_namespace' للفصل بينها.
    ]);