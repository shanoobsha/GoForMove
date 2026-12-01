(function($){
    function horizontalScrollBar() {
      var $D = {
        addClass: function(e, t) {
          "function" == typeof e.addClass ? e.addClass(t) : e.classList.add(t);
        },
        removeClass: function(e, t) {
          "function" == typeof e.removeClass ? e.removeClass(t) : e.classList.remove(t);
        },
        hide: function(e) {
          $D.addClass(e, "d-none");
        },
        show: function(e) {
          $D.removeClass(e, "d-none");
        }
      };
      var throttle = function ( callback, limit ) {
        var wait = false;
        return function () {
          if ( ! wait) {
            callback.apply( null, arguments );
            wait = true;
            setTimeout( function () { wait = false }, limit );
          }
        }
      }
      var requestAnimationFrameWithLeadingCall = function ( callback, context ) {
        if ( window.requestAnimationFrame ) {
          var initialCall = false;
          return function() {
            var args = arguments;
            if ( ! initialCall ) {
              initialCall = true;
              return callback.apply( context, args );
            }
            window.requestAnimationFrame(function () {
              callback.apply( context, args );
            })
          }
        } else {
          return throttle( callback, 16 );
        }
      }
      var horizontal_scroll_nav = {
        init: function() {
          var wrapperClass = '.horizontal-scroll-bar';
          var cateListClass = wrapperClass + ' ul';
          this._render = requestAnimationFrameWithLeadingCall( this._render.bind( this ) );
          this.categoryList = document.querySelector( cateListClass );
          if ( ! this.categoryList ) {
            return;
          }
          this.backArrow = document.querySelector( wrapperClass + " .scroll-backward a" );
          this.forwardArrow = document.querySelector( wrapperClass + " .scroll-forward a" );
          this.currentCategory = this.categoryList.querySelector( cateListClass + " li.active" );
          this.allCategoryLinks = this.categoryList.querySelectorAll( cateListClass + " li a" );
          // Fire up...
          this.initEvents();
          this._render();
          this._ensureActiveCategoryInView();
        },
        initEvents: function() {
          window.addEventListener("resize", this._render.bind(this));
          this.categoryList.addEventListener("scroll", this._render.bind(this));
          this.forwardArrow.addEventListener("click", this._forwardClicked.bind(this));
          this.backArrow.addEventListener("click", this._backClicked.bind(this));
          this.allCategoryLinks.forEach(function(t) {
            t.addEventListener("click", this._categoryClicked.bind(this));
          }.bind(this));
        },
        _render: function() {
          var t = 0 < this.categoryList.scrollLeft,
              e = this.categoryList.scrollLeft + this.categoryList.clientWidth >= this.categoryList.scrollWidth;
          t ? $D.show(this.backArrow) : $D.hide(this.backArrow);
          e ? $D.hide(this.forwardArrow) : $D.show(this.forwardArrow);
        },
        _forwardClicked: function( e ) {
          e.preventDefault();
          this.categoryList.scrollLeft += this.categoryList.clientWidth;
        },
        _backClicked: function( e ) {
          e.preventDefault( e );
          this.categoryList.scrollLeft -= this.categoryList.clientWidth;
        },
        _ensureActiveCategoryInView: function() {
          this.currentCategory && (
            this.currentCategory.offsetLeft + this.currentCategory.clientWidth < this.categoryList.clientWidth - this.forwardArrow.clientWidth || (
              this.categoryList.scrollLeft = this.currentCategory.offsetLeft - this.forwardArrow.clientWidth
            )
          );
        },
        _categoryClicked: function( event ) {
          var e = event.currentTarget.offsetLeft + event.currentTarget.clientWidth,
              i = this.categoryList.clientWidth + this.categoryList.scrollLeft - this.forwardArrow.clientWidth,
              n = e - i,
              r = i < e;
          console.log( this.forwardArrow.clientWidth );
          if ( event.currentTarget.offsetLeft - this.backArrow.clientWidth < this.categoryList.scrollLeft ) {
            this.categoryList.scrollLeft = event.currentTarget.offsetLeft - this.forwardArrow.clientWidth;
          }
          if ( r ) {
            this.categoryList.scrollLeft = this.categoryList.scrollLeft + n;
          }
          // event.currentTarget.offsetLeft - this.backArrow.clientWidth < this.categoryList.scrollLeft && (this.categoryList.scrollLeft = event.currentTarget.offsetLeft - this.forwardArrow.clientWidth),
          // r && (this.categoryList.scrollLeft = this.categoryList.scrollLeft + n);
        }
      };
      horizontal_scroll_nav.init();
    }
    horizontalScrollBar();
  
    $('[href="#"]').on( 'click', function ( e ) {
      e.preventDefault();
    } );
    $('.nav-bar a').on( 'click', function ( e ) {
      var el = $(this), li = el.closest('.item');
      $('.nav-bar .item').removeClass('active');
      li.addClass('active');
    } );
  })(jQuery);