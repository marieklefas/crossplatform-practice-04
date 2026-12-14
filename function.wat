
(module
  ;; Функция square: принимает целое число и возвращает квадрат
  (func (export "square") (param i32) (result i32)
    local.get 0
    local.get 0
    i32.mul
  )
)
