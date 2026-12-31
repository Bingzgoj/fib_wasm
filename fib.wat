(module
  (func $fib (export "fib") (param $n i32) (result i32)
    (local $acc i32)
    (local $tmp i32)

    (local.set $acc (i32.const 0))

    (if (i32.ge_s (local.get $n) (i32.const 2))
      (then
        (loop $loop
          (local.set $tmp (local.get $n))
          (local.set $n (i32.sub (local.get $tmp) (i32.const 2)))
          (local.set $acc
            (i32.add
              (local.get $acc)
              (call $fib (i32.sub (local.get $tmp) (i32.const 1)))))
          (br_if $loop (i32.gt_u (local.get $tmp) (i32.const 3)))
        )
      )
    )

    (i32.add (local.get $n) (local.get $acc))
  )

  ;; Unused helper: keeps this module multi-function so V8's optimizing tier
  ;; runs instead of staying on the baseline compiler.
  (func $unused (result i32) (i32.const 0))
)
